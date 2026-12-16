# GramSeva – Digital Complaint Portal for Gram Panchayat

A beginner-friendly full-stack college project built with **HTML, CSS, JavaScript, Python Flask and SQLite**.

## Features

### Citizen
- Citizen registration and login
- Submit complaints for roads, water supply, sanitation, drainage, streetlights and other issues
- Upload a complaint photograph
- Generate a unique complaint reference ID
- View complaint history and filter by category/status
- Track a complaint using reference ID + registered mobile number
- View status history and official remarks
- Receive in-app notifications
- Give feedback after a complaint is resolved

### Admin / Panchayat official
- Separate official sign-in and self-registration
- Officials can self-register; administrator-created official accounts are also supported
- Shared English/Kannada language switch across the portal
- Admin dashboard with complaint counts and category overview
- Review, search and filter complaints
- Update complaint status and add remarks
- Upload resolution photographs
- Assign complaints to authorized officials
- View registered citizens (admin only)
- Export complaint report as CSV

### Extra features
- Mobile-responsive interface
- Map link when latitude and longitude are provided
- Simple FAQ-style help assistant (rule-based, not an AI model)
- Complaint history/audit trail
- Basic form validation and CSRF token checks

## Technology stack
- Frontend: HTML, CSS, vanilla JavaScript, Jinja templates
- Backend: Python 3 + Flask
- Database: SQLite
- Password storage: Werkzeug password hashing
- Image handling: Flask upload route + local uploads folder

## Requirements
- Python 3.10 or newer
- VS Code (recommended)
- Internet connection for the optional Google Fonts import

## Setup in VS Code

### 1. Extract and open
Extract `GramSeva.zip`. In VS Code choose **File → Open Folder** and select the `GramSeva` folder.

### 2. Create a virtual environment

Windows PowerShell:
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, use Command Prompt:
```bat
.venv\Scripts\activate.bat
```

macOS/Linux:
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install packages
```bash
python -m pip install -r requirements.txt
```

### 4. Set a Flask secret key
For a local college demonstration, the built-in development key works, but replace it before deployment.

Windows PowerShell:
```powershell
$env:GRAMSEVA_SECRET_KEY="put-a-long-random-secret-here"
```

macOS/Linux:
```bash
export GRAMSEVA_SECRET_KEY="put-a-long-random-secret-here"
```

### 5. Create the first administrator
Run:
```bash
python app.py create-admin
```
Enter an admin email and a password of at least 12 characters. Keep these credentials private.

### Deploying on Render and creating the administrator

The SQLite database is created automatically when the application starts under Gunicorn. To create the first administrator on Render, open your Render service **Environment** settings and add:

- `GRAMSEVA_ADMIN_EMAIL`: the administrator's email address.
- `GRAMSEVA_ADMIN_PASSWORD`: a strong password of at least 12 characters.
- `GRAMSEVA_SECRET_KEY`: a long random secret value.

Save the environment variables and redeploy. The administrator account is created or promoted during application startup. Remove the admin email/password variables after the initial account has been created if you do not want them retained in the service environment. Keep the password private.

Officials can register at `/official-register` using their name, email, phone, village/office, designation and password, then sign in at `/official-login`. The official account is saved in the shared `users` table with role `official`. Email addresses are not restricted to a particular domain. Assign complaints to officials. Officials submit recommended status updates from assigned complaint details; those recommendations remain pending until an administrator approves them. Only administrator-approved updates are published in **Track Complaint**.

The public citizen login is separate at `/login`. Citizen and official accounts use the same basic profile fields; official accounts also record a designation. The homepage presents both citizen and government sign-in choices together. Use the **ಕನ್ನಡ** button in the header to switch between English and Kannada; the choice is remembered in the browser.

### 6. Start the website
```bash
python app.py
```
Open this address in your browser:
http://127.0.0.1:5000

The SQLite database `gramseva.db` is created automatically on first run.

## Create an official account
This starter project intentionally does not let public users choose an admin/official role. To create an official account for a classroom demo, use the following Python shell commands from the project folder:

```bash
python
```
Then:
```python
from app import init_db, create_admin
import sqlite3
from werkzeug.security import generate_password_hash
from datetime import datetime

init_db()
db = sqlite3.connect("gramseva.db")
db.execute("""
INSERT INTO users (name,email,phone,village,password_hash,role,created_at)
VALUES (?,?,?,?,?,'official',?)
""", ("Panchayat Official", "pdo@panchayath.gov.in", "9999999999",
      "Demo Village", generate_password_hash("OfficialDemo123!"),
      datetime.now().strftime("%Y-%m-%d %H:%M:%S")))
db.commit()
db.close()
exit()
```
Log in with the created official email and password. An admin must assign complaints to that official before the official can view or update them.

## Important project limitations and production checklist

This is a learning/demo starter, not a production-ready government service. Before real public deployment:
- Replace the development secret key with a strong secret stored in environment variables.
- Turn off Flask debug mode and use a production WSGI server.
- Add rate limiting, email/OTP verification, password reset and stronger abuse prevention.
- Add pagination and backups.
- Restrict uploaded image access per complaint; the starter protects the upload route with login but does not implement per-file ownership checks.
- Add stronger official-management screens and audit/security review.
- Use HTTPS and review privacy, data retention and consent requirements.
- Do not store real citizens' personal information in a public GitHub repository or demo database.
- Never commit `gramseva.db`, `.env` or uploaded citizen images.

## GitHub publishing

The `.gitignore` file excludes the local database, environment files, virtual environment and uploaded images.

```bash
git init
git add .
git commit -m "Initial GramSeva project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/GramSeva.git
git push -u origin main
```

Create the GitHub repository first. Replace `YOUR-USERNAME` with your GitHub username.

## Explain it to the evaluation panel

- **HTML** creates the pages and forms.
- **CSS** controls layout, colours and responsive design.
- **JavaScript** handles small browser interactions such as the mobile menu, file name preview and help assistant.
- **Python Flask** receives browser requests, validates input, checks login sessions and runs application logic.
- **SQLite** permanently stores users, complaints, status history, notifications and feedback.
- **Complaint ID** is generated when a complaint is saved, so citizens can refer to it.
- **Status history** records who changed a complaint and when.
- **Role-based access** separates citizen features from admin/official features.


## Render data persistence (required)

The application stores SQLite data and uploaded complaint images under `GRAMSEVA_DATA_DIR`. For durable storage on Render, attach a persistent disk to the web service with mount path `/var/data`, then add the environment variable `GRAMSEVA_DATA_DIR=/var/data`. Also set a stable, secret `GRAMSEVA_SECRET_KEY` in Render so signed login sessions remain valid across restarts and deploys. The application configures a 30-day permanent session; logging out explicitly ends that session.

Render Free web services do not support persistent disks. For a free service, use an external database such as Render Postgres (check its current expiry/plan terms) or another managed PostgreSQL provider and migrate the application database code before relying on it for long-term records. Do not assume SQLite on the default service filesystem is durable.

When a persistent disk is configured, the app attempts a one-time copy of an existing local `gramseva.db` and `uploads` directory into the mounted data directory if the target database does not already exist. This cannot recover data that Render has already erased from an earlier ephemeral instance.
