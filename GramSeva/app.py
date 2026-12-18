import os
import csv
import io
import sqlite3
import shutil
import secrets
import argparse
from datetime import datetime, timedelta
from functools import wraps
from pathlib import Path

from flask import (
    Flask, render_template, request, redirect, url_for, flash,
    session, g, abort, send_from_directory, send_file, make_response, has_app_context
)
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename

try:
    import psycopg
except ImportError:
    psycopg = None

BASE_DIR = Path(__file__).resolve().parent
# On Render, set GRAMSEVA_DATA_DIR=/var/data and attach a persistent disk there.
# Locally, data stays in the project directory.
DATA_DIR = Path(os.environ.get("GRAMSEVA_DATA_DIR", str(BASE_DIR))).expanduser()
DATA_DIR.mkdir(parents=True, exist_ok=True)
DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
IS_RENDER = os.environ.get("RENDER", "").strip().lower() == "true"
# Never silently fall back to temporary SQLite storage on Render. Doing so makes
# accounts and complaints disappear after a restart or when another instance serves a request.
if IS_RENDER and not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL is missing on Render. Add your Neon PostgreSQL connection string "
        "in the Render service Environment settings. GramSeva will not use temporary SQLite on Render."
    )
DATABASE = DATA_DIR / "gramseva.db"
UPLOAD_FOLDER = DATA_DIR / "uploads"

# One-time migration into the persistent Render disk, preserving the previous database.
LEGACY_DATABASE = BASE_DIR / "gramseva.db"
LEGACY_UPLOADS = BASE_DIR / "uploads"
if DATABASE != LEGACY_DATABASE and not DATABASE.exists() and LEGACY_DATABASE.exists():
    shutil.copy2(LEGACY_DATABASE, DATABASE)
if UPLOAD_FOLDER != LEGACY_UPLOADS and LEGACY_UPLOADS.exists():
    UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)
    for legacy_file in LEGACY_UPLOADS.iterdir():
        if legacy_file.is_file() and not (UPLOAD_FOLDER / legacy_file.name).exists():
            shutil.copy2(legacy_file, UPLOAD_FOLDER / legacy_file.name)
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}
MAX_UPLOAD_BYTES = 5 * 1024 * 1024
OFFICIAL_EMAIL_DOMAIN = "@panchayath.gov.in"  # Example display only; not enforced

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("GRAMSEVA_SECRET_KEY", "change-this-development-secret")
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=30)
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = os.environ.get("RENDER", "").lower() == "true"
app.config["MAX_CONTENT_LENGTH"] = MAX_UPLOAD_BYTES
app.config["UPLOAD_FOLDER"] = str(UPLOAD_FOLDER)
UPLOAD_FOLDER.mkdir(exist_ok=True)

CATEGORIES = ["Roads", "Water Supply", "Sanitation", "Drainage", "Streetlights", "Other"]
STATUSES = ["Submitted", "Under Review", "In Progress", "Resolved", "Rejected"]


class HybridRow(dict):
    """A row that supports both SQLite-style row['name'] and row[0] access."""
    def __getitem__(self, key):
        if isinstance(key, int):
            return list(self.values())[key]
        return super().__getitem__(key)


def postgres_row(cursor):
    """Build a compatible row maker for queries with and without result rows."""
    # PostgreSQL commands such as CREATE TABLE and ALTER TABLE have no
    # cursor.description. Psycopg still calls the row factory for them.
    if cursor.description is None:
        return lambda values: values
    column_names = [column.name for column in cursor.description]
    return lambda values: HybridRow(zip(column_names, values))


class PostgresCursor:
    def __init__(self, cursor, lastrowid=None):
        self.cursor = cursor
        self.lastrowid = lastrowid

    def fetchone(self):
        row = self.cursor.fetchone()
        return row

    def fetchall(self):
        return self.cursor.fetchall()

    def __iter__(self):
        return iter(self.cursor)


class PostgresConnection:
    def __init__(self, url):
        if psycopg is None:
            raise RuntimeError("PostgreSQL driver is missing. Install requirements.txt and redeploy.")
        self.connection = psycopg.connect(url, row_factory=postgres_row)

    def execute(self, sql, params=()):
        statement = sql.strip()
        wants_id = statement.lower().startswith("insert into complaints")
        if wants_id and " returning " not in statement.lower():
            statement += " RETURNING id"
        cursor = self.connection.cursor()
        cursor.execute(statement.replace("?", "%s"), tuple(params or ()))
        inserted_id = None
        if wants_id:
            result = cursor.fetchone()
            inserted_id = result["id"] if result else None
        return PostgresCursor(cursor, inserted_id)

    def commit(self):
        self.connection.commit()

    def close(self):
        self.connection.close()


def get_db():
    if "db" not in g:
        if DATABASE_URL:
            g.db = PostgresConnection(DATABASE_URL)
        else:
            g.db = sqlite3.connect(DATABASE, timeout=30)
            g.db.execute("PRAGMA journal_mode = WAL")
            g.db.execute("PRAGMA busy_timeout = 30000")
            g.db.row_factory = sqlite3.Row
            g.db.execute("PRAGMA foreign_keys = ON")
    return g.db


@app.teardown_appcontext
def close_db(error=None):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    if DATABASE_URL:
        if psycopg is None:
            raise RuntimeError("PostgreSQL is configured but psycopg is not installed.")
        db = PostgresConnection(DATABASE_URL)
        schema = """
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
                phone TEXT NOT NULL, village TEXT NOT NULL, password_hash TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'citizen' CHECK(role IN ('citizen','official','admin')),
                created_at TEXT NOT NULL, designation TEXT
            );
            CREATE TABLE IF NOT EXISTS complaints (
                id SERIAL PRIMARY KEY, complaint_code TEXT NOT NULL UNIQUE,
                user_id INTEGER NOT NULL REFERENCES users(id), title TEXT NOT NULL,
                description TEXT NOT NULL, category TEXT NOT NULL, village TEXT NOT NULL,
                location TEXT, latitude TEXT, longitude TEXT, image_filename TEXT,
                resolution_image TEXT, status TEXT NOT NULL DEFAULT 'Submitted',
                priority TEXT NOT NULL DEFAULT 'Normal', assigned_to INTEGER REFERENCES users(id),
                official_remarks TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
                resolved_at TEXT, proposed_status TEXT, proposed_remarks TEXT,
                proposed_by INTEGER, proposed_at TEXT, proposed_resolution_image TEXT
            );
            CREATE TABLE IF NOT EXISTS complaint_updates (
                id SERIAL PRIMARY KEY, complaint_id INTEGER NOT NULL REFERENCES complaints(id) ON DELETE CASCADE,
                changed_by INTEGER NOT NULL REFERENCES users(id), old_status TEXT,
                new_status TEXT NOT NULL, remarks TEXT, created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS notifications (
                id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id),
                complaint_id INTEGER REFERENCES complaints(id) ON DELETE CASCADE,
                message TEXT NOT NULL, is_read INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS feedback (
                id SERIAL PRIMARY KEY, complaint_id INTEGER NOT NULL UNIQUE REFERENCES complaints(id) ON DELETE CASCADE,
                user_id INTEGER NOT NULL REFERENCES users(id), rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
                comment TEXT, created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS uploaded_files (
                filename TEXT PRIMARY KEY, content BYTEA NOT NULL, content_type TEXT, created_at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_complaints_user ON complaints(user_id);
            CREATE INDEX IF NOT EXISTS idx_complaints_status ON complaints(status);
            CREATE INDEX IF NOT EXISTS idx_complaints_category ON complaints(category);
        """
        for statement in schema.split(";"):
            if statement.strip():
                db.execute(statement)

        # Upgrade databases created by earlier GramSeva versions as well.
        # IF NOT EXISTS makes these safe to run on every application start.
        db.execute("ALTER TABLE users ADD COLUMN IF NOT EXISTS designation TEXT")
        for column, definition in {
            "proposed_status": "TEXT",
            "proposed_remarks": "TEXT",
            "proposed_by": "INTEGER",
            "proposed_at": "TEXT",
            "proposed_resolution_image": "TEXT",
        }.items():
            db.execute(f"ALTER TABLE complaints ADD COLUMN IF NOT EXISTS {column} {definition}")

        db.commit()
        db.close()
        print("GramSeva database connected successfully: Neon PostgreSQL")
        return

    db = sqlite3.connect(DATABASE)
    db.execute("PRAGMA foreign_keys = ON")
    db.executescript("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        phone TEXT NOT NULL,
        village TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'citizen' CHECK(role IN ('citizen','official','admin')),
        created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS complaints (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        complaint_code TEXT NOT NULL UNIQUE,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT NOT NULL,
        village TEXT NOT NULL,
        location TEXT,
        latitude TEXT,
        longitude TEXT,
        image_filename TEXT,
        resolution_image TEXT,
        status TEXT NOT NULL DEFAULT 'Submitted',
        priority TEXT NOT NULL DEFAULT 'Normal',
        assigned_to INTEGER,
        official_remarks TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        resolved_at TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id),
        FOREIGN KEY(assigned_to) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS complaint_updates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        complaint_id INTEGER NOT NULL,
        changed_by INTEGER NOT NULL,
        old_status TEXT,
        new_status TEXT NOT NULL,
        remarks TEXT,
        created_at TEXT NOT NULL,
        FOREIGN KEY(complaint_id) REFERENCES complaints(id) ON DELETE CASCADE,
        FOREIGN KEY(changed_by) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        complaint_id INTEGER,
        message TEXT NOT NULL,
        is_read INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        FOREIGN KEY(user_id) REFERENCES users(id),
        FOREIGN KEY(complaint_id) REFERENCES complaints(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        complaint_id INTEGER NOT NULL UNIQUE,
        user_id INTEGER NOT NULL,
        rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
        comment TEXT,
        created_at TEXT NOT NULL,
        FOREIGN KEY(complaint_id) REFERENCES complaints(id) ON DELETE CASCADE,
        FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE INDEX IF NOT EXISTS idx_complaints_user ON complaints(user_id);
    CREATE INDEX IF NOT EXISTS idx_complaints_status ON complaints(status);
    CREATE INDEX IF NOT EXISTS idx_complaints_category ON complaints(category);

    CREATE TABLE IF NOT EXISTS uploaded_files (
        filename TEXT PRIMARY KEY,
        content BLOB NOT NULL,
        content_type TEXT,
        created_at TEXT NOT NULL
    );
    """)
    # Safe schema upgrades for databases created by earlier versions.
    user_columns = {row[1] for row in db.execute("PRAGMA table_info(users)").fetchall()}
    if "designation" not in user_columns:
        db.execute("ALTER TABLE users ADD COLUMN designation TEXT")
    columns = {row[1] for row in db.execute("PRAGMA table_info(complaints)").fetchall()}
    for column, definition in {
        "proposed_status": "TEXT",
        "proposed_remarks": "TEXT",
        "proposed_by": "INTEGER",
        "proposed_at": "TEXT",
        "proposed_resolution_image": "TEXT",
    }.items():
        if column not in columns:
            db.execute(f"ALTER TABLE complaints ADD COLUMN {column} {definition}")
    db.commit()
    db.close()
    print("GramSeva database initialized: local SQLite (local development only)")


def now_text():
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def csrf_token():
    if "_csrf_token" not in session:
        session["_csrf_token"] = secrets.token_hex(16)
    return session["_csrf_token"]


app.jinja_env.globals["csrf_token"] = csrf_token
app.jinja_env.globals["categories"] = CATEGORIES
app.jinja_env.globals["statuses"] = STATUSES


@app.before_request
def protect_post_requests():
    if request.method == "POST":
        token = request.form.get("_csrf_token", "")
        if not token or token != session.get("_csrf_token"):
            abort(400, description="Your form session expired. Please go back and try again.")


def login_required(view):
    @wraps(view)
    def wrapped(*args, **kwargs):
        if not session.get("user_id"):
            flash("Please log in to continue.", "warning")
            return redirect(url_for("login"))
        return view(*args, **kwargs)
    return wrapped


def role_required(*roles):
    def decorator(view):
        @wraps(view)
        def wrapped(*args, **kwargs):
            if not session.get("user_id"):
                flash("Please log in to continue.", "warning")
                return redirect(url_for("login"))
            if session.get("role") not in roles:
                abort(403)
            return view(*args, **kwargs)
        return wrapped
    return decorator


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def save_image(file_storage, prefix):
    if not file_storage or not file_storage.filename:
        return None
    if not allowed_file(file_storage.filename):
        raise ValueError("Only PNG, JPG, JPEG and WEBP images are allowed.")
    safe = secure_filename(file_storage.filename)
    unique_name = f"{prefix}_{secrets.token_hex(8)}_{safe}"
    content = file_storage.read()
    if DATABASE_URL:
        get_db().execute(
            "INSERT INTO uploaded_files (filename,content,content_type,created_at) VALUES (?,?,?,?)",
            (unique_name, content, file_storage.mimetype or "application/octet-stream", now_text())
        )
    else:
        file_storage.stream.seek(0)
        file_storage.save(UPLOAD_FOLDER / unique_name)
    return unique_name


def create_notification(user_id, complaint_id, message):
    db = get_db()
    db.execute(
        "INSERT INTO notifications (user_id, complaint_id, message, created_at) VALUES (?, ?, ?, ?)",
        (user_id, complaint_id, message, now_text())
    )


@app.route("/health/storage")
def storage_health():
    # Safe diagnostic endpoint: confirms which database this running service uses
    # without exposing connection strings, credentials, or citizen information.
    db = get_db()
    db.execute("SELECT 1").fetchone()
    backend = "Neon PostgreSQL" if DATABASE_URL else "local SQLite (not persistent on Render)"
    return f"OK - database connection working - {backend}", 200


@app.route("/")
def index():
    db = get_db()
    stats = {
        "total": db.execute("SELECT COUNT(*) FROM complaints").fetchone()[0],
        "resolved": db.execute("SELECT COUNT(*) FROM complaints WHERE status='Resolved'").fetchone()[0],
        "active": db.execute("SELECT COUNT(*) FROM complaints WHERE status IN ('Submitted','Under Review','In Progress')").fetchone()[0],
    }
    return render_template("index.html", stats=stats)


@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        email = request.form.get("email", "").strip().lower()
        phone = request.form.get("phone", "").strip()
        village = request.form.get("village", "").strip()
        password = request.form.get("password", "")
        if not all([name, email, phone, village, password]):
            flash("Please fill in all required fields.", "danger")
            return render_template("register.html")
        if len(password) < 8:
            flash("Password must contain at least 8 characters.", "danger")
            return render_template("register.html")
        db = get_db()
        try:
            db.execute(
                "INSERT INTO users (name,email,phone,village,password_hash,role,created_at) VALUES (?,?,?,?,?,'citizen',?)",
                (name, email, phone, village, generate_password_hash(password), now_text())
            )
            db.commit()
            flash("Account created. You can now log in.", "success")
            return redirect(url_for("login"))
        except (sqlite3.IntegrityError, psycopg.IntegrityError if psycopg else sqlite3.IntegrityError):
            flash("An account with this email already exists.", "danger")
    return render_template("register.html")


@app.route("/official-register", methods=["GET", "POST"])
def official_register():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        email = request.form.get("email", "").strip().lower()
        phone = request.form.get("phone", "").strip()
        village = request.form.get("village", "").strip()
        designation = request.form.get("designation", "").strip()
        password = request.form.get("password", "")
        confirm_password = request.form.get("confirm_password", "")
        if not all([name, email, phone, village, designation, password, confirm_password]):
            flash("Please complete all official registration fields.", "danger")
            return render_template("official_register.html")
        if len(password) < 8:
            flash("Password must contain at least 8 characters.", "danger")
            return render_template("official_register.html")
        if password != confirm_password:
            flash("Passwords do not match.", "danger")
            return render_template("official_register.html")
        try:
            db = get_db()
            db.execute("""
                INSERT INTO users (name,email,phone,village,designation,password_hash,role,created_at)
                VALUES (?,?,?,?,?,?, 'official',?)
            """, (name, email, phone, village, designation, generate_password_hash(password), now_text()))
            db.commit()
            flash("Government official account created. You can now sign in.", "success")
            return redirect(url_for("official_login"))
        except (sqlite3.IntegrityError, psycopg.IntegrityError if psycopg else sqlite3.IntegrityError):
            flash("An account with this email already exists. Please sign in or use another email.", "danger")
    return render_template("official_register.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")
        user = get_db().execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
        if user and user["role"] == "citizen" and check_password_hash(user["password_hash"], password):
            session.clear()
            session.permanent = True
            session["user_id"] = user["id"]
            session["name"] = user["name"]
            session["role"] = user["role"]
            session["_csrf_token"] = secrets.token_hex(16)
            flash(f"Welcome, {user['name']}!", "success")
            return redirect(url_for("admin_dashboard") if user["role"] in ("admin", "official") else url_for("dashboard"))
        flash("Invalid citizen email or password. Government officials must use the Government Official login.", "danger")
    return render_template("login.html")


@app.route("/official-login", methods=["GET", "POST"])
def official_login():
    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")
        user = get_db().execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
        if user and user["role"] in ("official", "admin") and check_password_hash(user["password_hash"], password):
            session.clear()
            session.permanent = True
            session["user_id"] = user["id"]
            session["name"] = user["name"]
            session["role"] = user["role"]
            session["_csrf_token"] = secrets.token_hex(16)
            flash(f"Welcome, {user['name']}!", "success")
            return redirect(url_for("admin_dashboard"))
        flash("Invalid government account credentials. Citizen accounts cannot use this portal.", "danger")
    return render_template("official_login.html")


@app.route("/logout", methods=["POST"])
@login_required
def logout():
    session.clear()
    flash("You have been logged out.", "success")
    return redirect(url_for("index"))


@app.route("/dashboard")
@login_required
@role_required("citizen")
def dashboard():
    db = get_db()
    uid = session["user_id"]
    complaints = db.execute(
        "SELECT * FROM complaints WHERE user_id=? ORDER BY created_at DESC LIMIT 8", (uid,)
    ).fetchall()
    counts = {}
    for status in STATUSES:
        counts[status] = db.execute(
            "SELECT COUNT(*) FROM complaints WHERE user_id=? AND status=?", (uid, status)
        ).fetchone()[0]
    notifications = db.execute(
        "SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 5", (uid,)
    ).fetchall()
    return render_template("dashboard.html", complaints=complaints, counts=counts, notifications=notifications)


@app.route("/complaints/new", methods=["GET", "POST"])
@login_required
@role_required("citizen")
def new_complaint():
    if request.method == "POST":
        title = request.form.get("title", "").strip()
        description = request.form.get("description", "").strip()
        category = request.form.get("category", "")
        village = request.form.get("village", "").strip()
        location = request.form.get("location", "").strip()
        latitude = request.form.get("latitude", "").strip()
        longitude = request.form.get("longitude", "").strip()
        if not title or not description or category not in CATEGORIES or not village:
            flash("Please complete the required fields.", "danger")
            return render_template("new_complaint.html")
        try:
            image_name = save_image(request.files.get("image"), "complaint")
        except ValueError as exc:
            flash(str(exc), "danger")
            return render_template("new_complaint.html")
        db = get_db()
        code = "GRM-" + datetime.now().strftime("%y%m%d") + "-" + secrets.token_hex(3).upper()
        cur = db.execute("""
            INSERT INTO complaints
            (complaint_code,user_id,title,description,category,village,location,latitude,longitude,image_filename,status,created_at,updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,'Submitted',?,?)
        """, (code, session["user_id"], title, description, category, village, location, latitude, longitude, image_name, now_text(), now_text()))
        complaint_id = cur.lastrowid
        db.execute(
            "INSERT INTO complaint_updates (complaint_id,changed_by,old_status,new_status,remarks,created_at) VALUES (?,?,NULL,'Submitted','Complaint registered successfully.',?)",
            (complaint_id, session["user_id"], now_text())
        )
        create_notification(session["user_id"], complaint_id, f"Your complaint {code} has been registered.")
        db.commit()
        flash(f"Complaint submitted successfully. Your reference ID is {code}.", "success")
        return redirect(url_for("complaint_detail", complaint_id=complaint_id))
    return render_template("new_complaint.html")


@app.route("/my-complaints")
@login_required
@role_required("citizen")
def my_complaints():
    status = request.args.get("status", "")
    category = request.args.get("category", "")
    search = request.args.get("q", "").strip()
    query = "SELECT * FROM complaints WHERE user_id=?"
    params = [session["user_id"]]
    if status in STATUSES:
        query += " AND status=?"
        params.append(status)
    if category in CATEGORIES:
        query += " AND category=?"
        params.append(category)
    if search:
        query += " AND (complaint_code LIKE ? OR title LIKE ?)"
        params.extend([f"%{search}%", f"%{search}%"])
    query += " ORDER BY created_at DESC"
    complaints = get_db().execute(query, params).fetchall()
    return render_template("my_complaints.html", complaints=complaints, selected_status=status, selected_category=category, search=search)


@app.route("/track", methods=["GET", "POST"])
@login_required
def track():
    # Citizens can only track complaints they own. Staff may use this page
    # for lookup because staff already have complaint-management access.
    complaint = None
    updates = []
    if request.method == "POST":
        code = request.form.get("complaint_code", "").strip().upper()
        db = get_db()
        if session.get("role") == "citizen":
            complaint = db.execute("""
                SELECT c.complaint_code,c.title,c.category,c.village,c.status,c.created_at,
                       c.updated_at,c.official_remarks,c.resolved_at
                FROM complaints c
                WHERE c.complaint_code=? AND c.user_id=?
            """, (code, session["user_id"])).fetchone()
            owner_filter = " AND c.user_id=?"
            update_params = [code, session["user_id"]]
        elif session.get("role") in ("official", "admin"):
            complaint = db.execute("""
                SELECT c.complaint_code,c.title,c.category,c.village,c.status,c.created_at,
                       c.updated_at,c.official_remarks,c.resolved_at
                FROM complaints c WHERE c.complaint_code=?
            """, (code,)).fetchone()
            owner_filter = ""
            update_params = [code]
        else:
            abort(403)
        if not complaint:
            flash("No matching complaint was found in your account.", "danger")
        else:
            updates = db.execute("""
                SELECT cu.new_status, cu.remarks, cu.created_at, actor.name AS actor_name
                FROM complaint_updates cu
                JOIN users actor ON actor.id=cu.changed_by
                JOIN complaints c ON c.id=cu.complaint_id
                WHERE c.complaint_code=?""" + owner_filter + """
                ORDER BY cu.created_at ASC, cu.id ASC
            """, update_params).fetchall()
    return render_template("track.html", complaint=complaint, updates=updates)


@app.route("/complaint/<int:complaint_id>")
@login_required
def complaint_detail(complaint_id):
    db = get_db()
    complaint = db.execute("""
        SELECT c.*, u.name AS citizen_name, u.phone AS citizen_phone
        FROM complaints c JOIN users u ON c.user_id=u.id WHERE c.id=?
    """, (complaint_id,)).fetchone()
    if not complaint:
        abort(404)
    if session["role"] == "citizen" and complaint["user_id"] != session["user_id"]:
        abort(403)
    updates = db.execute("""
        SELECT cu.*, u.name AS actor_name FROM complaint_updates cu
        JOIN users u ON cu.changed_by=u.id WHERE cu.complaint_id=? ORDER BY cu.created_at ASC
    """, (complaint_id,)).fetchall()
    feedback = db.execute("SELECT * FROM feedback WHERE complaint_id=?", (complaint_id,)).fetchone()
    officials = db.execute("SELECT id,name FROM users WHERE role='official' ORDER BY name").fetchall() if session["role"] == "admin" else []
    proposal = None
    if session["role"] == "admin" and complaint["proposed_by"]:
        proposal = db.execute("SELECT name FROM users WHERE id=?", (complaint["proposed_by"],)).fetchone()
    return render_template("complaint_detail.html", complaint=complaint, updates=updates, feedback=feedback, officials=officials, proposal=proposal)


@app.route("/notifications")
@login_required
@role_required("citizen")
def notifications():
    db = get_db()
    db.execute("UPDATE notifications SET is_read=1 WHERE user_id=?", (session["user_id"],))
    db.commit()
    rows = db.execute("SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC", (session["user_id"],)).fetchall()
    return render_template("notifications.html", notifications=rows)


@app.route("/feedback/<int:complaint_id>", methods=["POST"])
@login_required
@role_required("citizen")
def submit_feedback(complaint_id):
    rating = request.form.get("rating", type=int)
    comment = request.form.get("comment", "").strip()
    db = get_db()
    complaint = db.execute("SELECT * FROM complaints WHERE id=? AND user_id=?", (complaint_id, session["user_id"])).fetchone()
    if not complaint or complaint["status"] != "Resolved":
        abort(403)
    if rating not in range(1, 6):
        flash("Please select a rating from 1 to 5.", "danger")
    else:
        try:
            db.execute("INSERT INTO feedback (complaint_id,user_id,rating,comment,created_at) VALUES (?,?,?,?,?)",
                       (complaint_id, session["user_id"], rating, comment, now_text()))
            db.commit()
            flash("Thank you for your feedback!", "success")
        except (sqlite3.IntegrityError, psycopg.IntegrityError if psycopg else sqlite3.IntegrityError):
            flash("Feedback has already been submitted for this complaint.", "warning")
    return redirect(url_for("complaint_detail", complaint_id=complaint_id))


@app.route("/admin")
@login_required
@role_required("admin", "official")
def admin_dashboard():
    db = get_db()
    # Officials and administrators can review submitted complaints; citizens only see their own.
    base_where, base_params = "", []
    total = db.execute("SELECT COUNT(*) FROM complaints" + base_where, base_params).fetchone()[0]
    counts = {}
    for status in STATUSES:
        sql = "SELECT COUNT(*) FROM complaints WHERE status=?"
        params = [status]
        # Official dashboard totals include all complaints, including unassigned ones.
        counts[status] = db.execute(sql, params).fetchone()[0]
    complaints = db.execute("""
        SELECT c.*,u.name AS citizen_name FROM complaints c
        JOIN users u ON c.user_id=u.id
        ORDER BY c.created_at DESC LIMIT 10
    """).fetchall()
    category_counts = db.execute("SELECT category,COUNT(*) AS amount FROM complaints GROUP BY category").fetchall()
    officials = db.execute("SELECT id,name FROM users WHERE role='official' ORDER BY name").fetchall() if session["role"] == "admin" else []
    return render_template("admin_dashboard.html", total=total, counts=counts, complaints=complaints, category_counts=category_counts, officials=officials)


@app.route("/admin/complaints")
@login_required
@role_required("admin", "official")
def manage_complaints():
    db = get_db()
    status = request.args.get("status", "")
    category = request.args.get("category", "")
    search = request.args.get("q", "").strip()
    query = "SELECT c.*,u.name AS citizen_name FROM complaints c JOIN users u ON c.user_id=u.id WHERE 1=1"
    params = []
    if status in STATUSES:
        query += " AND c.status=?"
        params.append(status)
    if category in CATEGORIES:
        query += " AND c.category=?"
        params.append(category)
    if search:
        query += " AND (c.complaint_code LIKE ? OR c.title LIKE ? OR u.name LIKE ?)"
        params.extend([f"%{search}%", f"%{search}%", f"%{search}%"])
    query += " ORDER BY c.created_at DESC"
    complaints = db.execute(query, params).fetchall()
    return render_template("manage_complaints.html", complaints=complaints, selected_status=status, selected_category=category, search=search)


@app.route("/admin/complaint/<int:complaint_id>/update", methods=["POST"])
@login_required
@role_required("admin", "official")
def update_complaint(complaint_id):
    db = get_db()
    complaint = db.execute("SELECT * FROM complaints WHERE id=?", (complaint_id,)).fetchone()
    if not complaint:
        abort(404)
    # Any authenticated government official may update a complaint;
    # assignment remains an administrative routing aid, not a publication gate.
    status = request.form.get("status", "")
    remarks = request.form.get("remarks", "").strip()
    if status not in STATUSES:
        flash("Invalid complaint status.", "danger")
        return redirect(url_for("complaint_detail", complaint_id=complaint_id))
    resolution_image = complaint["resolution_image"]
    if status == "Resolved":
        try:
            resolution_image = save_image(request.files.get("resolution_image"), "resolution") or resolution_image
        except ValueError as exc:
            flash(str(exc), "danger")
            return redirect(url_for("complaint_detail", complaint_id=complaint_id))
    # Official and administrator updates are published immediately to the complaint owner.
    resolved_at = now_text() if status == "Resolved" else None
    db.execute("""
        UPDATE complaints SET status=?,official_remarks=?,resolution_image=?,updated_at=?,resolved_at=?,proposed_status=NULL,proposed_remarks=NULL,proposed_by=NULL,proposed_at=NULL,proposed_resolution_image=NULL WHERE id=?
    """, (status, remarks, resolution_image, now_text(), resolved_at, complaint_id))
    db.execute("""
        INSERT INTO complaint_updates (complaint_id,changed_by,old_status,new_status,remarks,created_at)
        VALUES (?,?,?,?,?,?)
    """, (complaint_id, session["user_id"], complaint["status"], status, remarks, now_text()))
    create_notification(
        complaint["user_id"], complaint_id,
        f"Your complaint {complaint['complaint_code']} was updated to {status}."
    )
    db.commit()
    # Read back the committed status so the staff member sees the saved value.
    saved = db.execute(
        "SELECT status,updated_at FROM complaints WHERE id=?", (complaint_id,)
    ).fetchone()
    flash(f"Update published successfully. Saved status: {saved['status']}. The complaint owner has been notified.", "success")
    return redirect(url_for("complaint_detail", complaint_id=complaint_id))


@app.route("/admin/complaint/<int:complaint_id>/approve", methods=["POST"])
@login_required
@role_required("admin")
def approve_official_update(complaint_id):
    db = get_db()
    complaint = db.execute("SELECT * FROM complaints WHERE id=?", (complaint_id,)).fetchone()
    if not complaint:
        abort(404)
    proposed_status = complaint["proposed_status"]
    if not proposed_status or proposed_status not in STATUSES:
        flash("There is no valid pending recommendation to approve.", "warning")
        return redirect(url_for("complaint_detail", complaint_id=complaint_id))
    remarks = complaint["proposed_remarks"] or ""
    resolution_image = complaint["proposed_resolution_image"] or complaint["resolution_image"]
    resolved_at = now_text() if proposed_status == "Resolved" else None
    db.execute("""
        UPDATE complaints SET status=?,official_remarks=?,resolution_image=?,updated_at=?,resolved_at=?,
        proposed_status=NULL,proposed_remarks=NULL,proposed_by=NULL,proposed_at=NULL,proposed_resolution_image=NULL
        WHERE id=?
    """, (proposed_status, remarks, resolution_image, now_text(), resolved_at, complaint_id))
    db.execute("""
        INSERT INTO complaint_updates (complaint_id,changed_by,old_status,new_status,remarks,created_at)
        VALUES (?,?,?,?,?,?)
    """, (complaint_id, session["user_id"], complaint["status"], proposed_status, remarks, now_text()))
    create_notification(complaint["user_id"], complaint_id,
        f"Your complaint {complaint['complaint_code']} has an approved update: {proposed_status}.")
    db.commit()
    flash("Official recommendation approved and published to citizen tracking.", "success")
    return redirect(url_for("complaint_detail", complaint_id=complaint_id))


@app.route("/admin/complaint/<int:complaint_id>/reject-recommendation", methods=["POST"])
@login_required
@role_required("admin")
def reject_official_update(complaint_id):
    db = get_db()
    complaint = db.execute("SELECT * FROM complaints WHERE id=?", (complaint_id,)).fetchone()
    if not complaint:
        abort(404)
    db.execute("""
        UPDATE complaints SET proposed_status=NULL,proposed_remarks=NULL,proposed_by=NULL,proposed_at=NULL,proposed_resolution_image=NULL
        WHERE id=?
    """, (complaint_id,))
    db.commit()
    flash("Pending recommendation rejected. The citizen-facing status remains unchanged.", "info")
    return redirect(url_for("complaint_detail", complaint_id=complaint_id))


@app.route("/admin/complaint/<int:complaint_id>/assign", methods=["POST"])
@login_required
@role_required("admin")
def assign_complaint(complaint_id):
    official_id = request.form.get("official_id", type=int)
    db = get_db()
    official = db.execute("SELECT * FROM users WHERE id=? AND role='official'", (official_id,)).fetchone()
    complaint = db.execute("SELECT * FROM complaints WHERE id=?", (complaint_id,)).fetchone()
    if not official or not complaint:
        flash("Select a valid official.", "danger")
    else:
        db.execute("UPDATE complaints SET assigned_to=?,updated_at=? WHERE id=?", (official_id, now_text(), complaint_id))
        create_notification(complaint["user_id"], complaint_id, f"Your complaint {complaint['complaint_code']} has been assigned to an official.")
        db.commit()
        flash("Complaint assigned successfully.", "success")
    return redirect(url_for("complaint_detail", complaint_id=complaint_id))


@app.route("/admin/officials/create", methods=["POST"])
@login_required
@role_required("admin")
def create_official_account():
    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip().lower()
    phone = request.form.get("phone", "").strip()
    village = request.form.get("village", "").strip()
    designation = request.form.get("designation", "").strip()
    password = request.form.get("password", "")
    if not all([name, email, phone, village]) or len(password) < 8:
        flash("Complete all official details and use a password of at least 8 characters.", "danger")
        return redirect(url_for("admin_dashboard"))
    db = get_db()
    try:
        db.execute("""
            INSERT INTO users (name,email,phone,village,designation,password_hash,role,created_at)
            VALUES (?,?,?,?,?,?, 'official',?)
        """, (name, email, phone, village, designation, generate_password_hash(password), now_text()))
        db.commit()
        flash("Government official account created. Share the login details securely.", "success")
    except (sqlite3.IntegrityError, psycopg.IntegrityError if psycopg else sqlite3.IntegrityError):
        flash("An account with this email already exists.", "danger")
    return redirect(url_for("admin_dashboard"))


@app.route("/admin/citizens")
@login_required
@role_required("admin")
def citizens():
    rows = get_db().execute("SELECT id,name,email,phone,village,created_at FROM users WHERE role='citizen' ORDER BY created_at DESC").fetchall()
    return render_template("citizens.html", citizens=rows)


@app.route("/admin/reports.csv")
@login_required
@role_required("admin")
def export_report():
    rows = get_db().execute("""
        SELECT c.complaint_code,c.title,c.category,c.village,c.status,c.priority,c.created_at,c.updated_at,u.name,u.phone
        FROM complaints c JOIN users u ON c.user_id=u.id ORDER BY c.created_at DESC
    """).fetchall()
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Complaint ID","Title","Category","Village","Status","Priority","Submitted At","Updated At","Citizen","Phone"])
    for row in rows:
        writer.writerow(list(row))
    response = make_response("\ufeff" + output.getvalue())
    response.headers["Content-Disposition"] = "attachment; filename=gramseva_complaints.csv"
    response.headers["Content-Type"] = "text/csv; charset=utf-8"
    return response


@app.route("/uploads/<path:filename>")
@login_required
def uploaded_file(filename):
    # Verify that the requested file belongs to a complaint the current user may view.
    db = get_db()
    if session.get("role") == "admin":
        allowed = db.execute(
            "SELECT 1 FROM complaints WHERE image_filename=? OR resolution_image=? LIMIT 1",
            (filename, filename)
        ).fetchone()
    elif session.get("role") == "official":
        allowed = db.execute(
            "SELECT 1 FROM complaints WHERE image_filename=? OR resolution_image=? LIMIT 1",
            (filename, filename)
        ).fetchone()
    else:
        allowed = db.execute(
            "SELECT 1 FROM complaints WHERE user_id=? AND (image_filename=? OR resolution_image=?) LIMIT 1",
            (session["user_id"], filename, filename)
        ).fetchone()
    if not allowed:
        abort(403)
    if DATABASE_URL:
        stored = db.execute(
            "SELECT content,content_type FROM uploaded_files WHERE filename=?",
            (filename,)
        ).fetchone()
        if stored:
            return send_file(io.BytesIO(stored["content"]), mimetype=stored["content_type"] or "application/octet-stream")
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)


@app.errorhandler(403)
def forbidden(error):
    return render_template("error.html", code=403, message="You do not have permission to view this page."), 403


@app.errorhandler(404)
def not_found(error):
    return render_template("error.html", code=404, message="The page or record you requested was not found."), 404


@app.errorhandler(400)
def bad_request(error):
    return render_template("error.html", code=400, message=getattr(error, "description", "Invalid request.")), 400


def create_admin(email, password, name="GramSeva Administrator"):
    email = (email or "").strip().lower()
    if not email or not password:
        raise ValueError("Admin email and password are required.")
    db = get_db() if has_app_context() else (PostgresConnection(DATABASE_URL) if DATABASE_URL else sqlite3.connect(DATABASE))
    if not DATABASE_URL:
        db.execute("PRAGMA foreign_keys = ON")
        db.row_factory = sqlite3.Row
    existing = db.execute("SELECT id FROM users WHERE email=?", (email.lower(),)).fetchone()
    if existing:
        db.execute("UPDATE users SET role='admin' WHERE email=?", (email.lower(),))
    else:
        db.execute("""
            INSERT INTO users (name,email,phone,village,password_hash,role,created_at)
            VALUES (?,?,?,?,?,'admin',?)
        """, (name, email.lower(), "0000000000", "Panchayat Office", generate_password_hash(password), now_text()))
    db.commit()
    db.close()


# Initialize the database whenever this module is loaded, including under Gunicorn.
# CREATE TABLE IF NOT EXISTS keeps this safe on subsequent application starts.
init_db()

# Optional one-time/managed admin bootstrap using Render environment variables.
# Set both variables in Render to create or refresh the administrator account.
_bootstrap_admin_email = os.environ.get("GRAMSEVA_ADMIN_EMAIL", "").strip().lower()
_bootstrap_admin_password = os.environ.get("GRAMSEVA_ADMIN_PASSWORD", "")
if _bootstrap_admin_email and _bootstrap_admin_password:
    create_admin(_bootstrap_admin_email, _bootstrap_admin_password)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("command", nargs="?", default="run", choices=["run", "create-admin"])
    args = parser.parse_args()
    if args.command == "create-admin":
        email = input("Admin email: ").strip().lower()
        password = input("Admin password (minimum 12 characters): ")
        if len(password) < 12:
            raise SystemExit("Use at least 12 characters.")
        create_admin(email, password)
        print("Admin account created/updated. Start the server with: python app.py")
    else:
        app.run(debug=True)
