const chat = document.querySelector("#chat");
const form = document.querySelector("#form");
const input = document.querySelector("#msg");

const guides = {
  wifi: `WI-FI DEFENSE CHECKLIST
1. Change the router administrator password.
2. Use WPA2-AES or WPA3 where supported.
3. Set a long, unique Wi-Fi passphrase.
4. Install router firmware updates.
5. Disable WPS if you do not need it.
6. Review connected devices in your router's official app.
7. Use a guest network for visitors.

Only manage networks you own or are authorized to administer.`,
  camera: `CAMERA PRIVACY
1. Change default camera passwords.
2. Enable multi-factor authentication.
3. Install official firmware updates.
4. Disable remote access features you do not need.
5. Review authorized users and account sessions.
6. Position cameras to respect other people's privacy.

These steps are for cameras you own or administer.`,
  training: `BEGINNER CYBERSECURITY TRAINING
1. Learn IP addresses, DNS, HTTP and HTTPS.
2. Study passwords, MFA and phishing.
3. Learn Linux command-line fundamentals.
4. Practice in intentionally vulnerable training labs.
5. Record what you learn and how to fix each weakness.

Only practice in systems where you have permission.`,
  incident: `INCIDENT RESPONSE
1. If safe, disconnect a suspected compromised device from the network.
2. From a separate trusted device, secure your email and enable MFA.
3. Contact your organization's IT/security team if this is a work device.
4. Preserve suspicious messages and write down what happened.
5. Update the device and use trusted security tools.
6. Review account sessions and revoke unknown sessions.

Do not attempt to access someone else's systems.`
};

function addMessage(text, role) {
  const p = document.createElement("p");
  p.className = role;
  p.textContent = text;
  chat.appendChild(p);
  chat.scrollTop = chat.scrollHeight;
}

function respond(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage(clean, "user");

  const lower = clean.toLowerCase();
  if (/^(hi|hey|hello|hello spider|good morning|good evening)[!. ]*$/i.test(clean)) {
    addMessage("Hello, Operator. SPIDER TOOL local guide is ready. Choose a defensive operation: Wi-Fi defense, camera privacy, training, or incident response.", "bot");
    return;
  }

  const key =
    (lower.includes("wifi") || lower.includes("wi-fi") || lower.includes("router")) ? "wifi" :
    (lower.includes("camera") || lower.includes("webcam") || lower.includes("cctv")) ? "camera" :
    (lower.includes("training") || lower.includes("learn") || lower.includes("ethical") || lower.includes("beginner")) ? "training" :
    (lower.includes("incident") || lower.includes("compromised") || lower.includes("malware") || lower.includes("hacked")) ? "incident" :
    null;

  if (key) {
    addMessage(guides[key] + "\n\n— SPIDER TOOL / LOCAL GUIDE", "bot");
  } else {
    addMessage(`LOCAL GUIDE MODE

I can currently help with:
• Home Wi-Fi and router defense
• Privacy for cameras you own
• Beginner cybersecurity learning
• Responding to a suspected compromised device

Choose one of the Quick Operations or ask about one of these topics.

This is a static demo, not a live AI model. It does not scan networks, access cameras, test passwords, or control devices.`, "bot");
  }
}

document.querySelectorAll("[data-topic]").forEach(button => {
  button.addEventListener("click", () => respond(button.dataset.topic));
});

form.addEventListener("submit", event => {
  event.preventDefault();
  respond(input.value);
  input.value = "";
});
