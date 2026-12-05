const panels = [...document.querySelectorAll(".panel")];
document.querySelectorAll(".tool-card").forEach(card => card.addEventListener("click", () => {
  document.querySelectorAll(".tool-card").forEach(c => c.classList.remove("active"));
  card.classList.add("active");
  panels.forEach(p => p.classList.toggle("hidden", p.id !== card.dataset.panel));
  document.getElementById(card.dataset.panel).scrollIntoView({behavior:"smooth",block:"start"});
}));

const log = document.getElementById("chatLog");
function addMessage(who, text) {
  const item = document.createElement("div");
  item.className = "message " + (who === "YOU" ? "user" : "spider");
  const name = document.createElement("b"); name.textContent = who;
  const p = document.createElement("p"); p.textContent = text;
  item.append(name,p); log.appendChild(item); log.scrollTop = log.scrollHeight;
}
function spiderReply(q) {
  const s = q.toLowerCase();
  if (/hello|hi\b|hey|good morning/.test(s)) return "Hello, operator. SPIDER is online in local demo mode. What security topic are we working on?";
  if (/phish|scam|suspicious link/.test(s)) return "Do not click the link or reply. Open the organisation's official app or type its known address yourself. Report the message, then delete it. Never share passwords or one-time codes.";
  if (/password|passphrase/.test(s)) return "Use a long, unique password for every account. A password manager can create and store them. Never reuse a password, and do not share real passwords in this chat.";
  if (/wifi|wi-fi|router/.test(s)) return "For a network you own or administer: change the router's default admin password, use WPA2-AES or WPA3, update firmware, disable WPS if not needed, and review connected devices in the router's official app.";
  if (/camera|webcam/.test(s)) return "For your own camera: update its firmware, change default credentials, enable MFA if offered, review account sessions and sharing settings, and disable remote access if you do not need it.";
  if (/hack|scan|crack|break into/.test(s)) return "I can help with defensive security and authorised lab exercises, but not breaking into accounts, cameras, Wi-Fi networks, or devices. Tell me what you own or have permission to test, and we can choose a safe approach.";
  if (/ipad|iphone|device/.test(s)) return "On iPad or iPhone, install updates in Settings, use a strong passcode, enable two-factor authentication for your Apple Account, review Settings > Privacy & Security, and check Settings > General > VPN & Device Management for profiles you recognise.";
  if (/start|learn|study/.test(s)) return "Start with account security, phishing awareness, networking basics, and Linux fundamentals. Practise hands-on skills only in beginner labs designed for training, such as a local virtual lab.";
  if (/help|what can you do/.test(s)) return "I can explain account and device protection, phishing, Wi-Fi hardening for your own router, privacy settings, incident notes, and beginner cyber concepts. This offline demo does not perform scans or connect to live AI.";
  return "I am running with built-in offline answers, not a live AI model. Try asking about phishing, passwords, securing your own Wi-Fi router, iPad safety, cameras you own, or beginner cybersecurity learning.";
}
document.getElementById("chatForm").addEventListener("submit", e => {
  e.preventDefault(); const input = document.getElementById("chatInput");
  const q = input.value.trim(); if (!q) return;
  addMessage("YOU", q); input.value = "";
  setTimeout(() => addMessage("SPIDER", spiderReply(q)), 180);
});

const pw = document.getElementById("pwInput");
pw.addEventListener("input", () => {
  const v = pw.value; let score = 0;
  if (v.length >= 12) score++; if (v.length >= 16) score++;
  if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
  if (/\d/.test(v)) score++; if (/[^A-Za-z0-9]/.test(v)) score++;
  const pct = Math.min(100, score * 20);
  document.getElementById("pwMeter").style.width = pct + "%";
  const labels = ["Very weak","Weak","Fair","Good","Strong","Very strong"];
  document.getElementById("pwResult").textContent = v ? labels[score] + " — rough estimate only. Length and uniqueness matter most." : "Waiting for sample…";
});

const checks = [...document.querySelectorAll("#deviceChecks input")];
function updateChecks(){ const n=checks.filter(c=>c.checked).length; document.getElementById("checkProgress").textContent = `${n} of ${checks.length} checks complete`; }
checks.forEach(c=>c.addEventListener("change",updateChecks));
document.getElementById("makeReport").addEventListener("click",()=>{
  const text = `SPIDER TOOL — INCIDENT NOTES\n\nWhat happened:\n${document.getElementById("incidentWhat").value || "Not provided"}\n\nWhen noticed:\n${document.getElementById("incidentWhen").value || "Not provided"}\n\nActions taken:\n${document.getElementById("incidentAction").value || "Not provided"}\n\nReminder: preserve relevant evidence and contact the affected service through official channels.`;
  document.getElementById("reportOutput").value=text;
});
document.getElementById("copyReport").addEventListener("click",async()=>{
  const out=document.getElementById("reportOutput");
  if(!out.value) return;
  try { await navigator.clipboard.writeText(out.value); document.getElementById("copyReport").textContent="COPIED"; }
  catch { out.select(); document.execCommand("copy"); document.getElementById("copyReport").textContent="COPIED"; }
});
document.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{
  document.getElementById("quizResult").textContent = b.dataset.correct==="true" ? "Correct. Never share one-time codes." : "Not safe. Real support teams should never ask for your one-time code.";
}));