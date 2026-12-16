document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (menuToggle && nav) menuToggle.addEventListener("click", () => nav.classList.toggle("nav-open"));

  document.querySelectorAll(".flash-close").forEach(button => {
    button.addEventListener("click", () => button.closest(".flash").remove());
  });

  const imageInput = document.getElementById("complaintImage");
  const fileName = document.getElementById("fileName");
  if (imageInput && fileName) imageInput.addEventListener("change", () => {
    fileName.textContent = imageInput.files.length ? imageInput.files[0].name : "No file selected";
  });

  const launch = document.getElementById("chatLaunch");
  const panel = document.getElementById("chatPanel");
  const close = document.getElementById("chatClose");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const body = document.getElementById("chatBody");
  if (launch && panel) launch.addEventListener("click", () => { panel.hidden = !panel.hidden; });
  if (close && panel) close.addEventListener("click", () => panel.hidden = true);

  const answers = [
    { keys: ["submit", "register", "file", "new complaint"], answer: "To submit an issue, create a citizen account, log in and choose “New complaint”. Add a title, category, village, description and (if available) a photo." },
    { keys: ["track", "status", "reference", "id"], answer: "Open Track Complaint and enter your complaint reference ID along with the mobile number registered with that complaint." },
    { keys: ["category", "type"], answer: "You can report Roads, Water Supply, Sanitation, Drainage, Streetlights and Other village issues." },
    { keys: ["resolved", "fixed", "feedback"], answer: "When a complaint is marked Resolved, log in, open its details and submit a 1-to-5-star rating with an optional comment." },
    { keys: ["admin", "official"], answer: "Panchayat officials and administrators use their authorized accounts on the Login page. Citizen registration cannot create an admin account." }
  ];
  if (form && input && body) form.addEventListener("submit", event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    const user = document.createElement("p");
    user.className = "user-message";
    user.textContent = question;
    body.appendChild(user);
    const normalized = question.toLowerCase();
    const match = answers.find(item => item.keys.some(key => normalized.includes(key)));
    const reply = document.createElement("p");
    reply.className = "bot-message";
    reply.textContent = match ? match.answer : "I can help with submitting complaints, tracking status, categories, feedback and account roles. Try asking about one of these topics.";
    body.appendChild(reply);
    input.value = "";
    body.scrollTop = body.scrollHeight;
  });
});
