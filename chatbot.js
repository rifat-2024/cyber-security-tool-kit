const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Event listeners
sendBtn.addEventListener("click", handleSend);
userInput.addEventListener("keydown", e => {
  if (e.key === "Enter") handleSend();
});

// Handle user sending message
function handleSend() {
  const input = userInput.value.trim();
  if (!input) return;

  addMessage(input, "user");
  userInput.value = "";

  setTimeout(() => {
    const botReply = getBotReply(input);
    addMessage(botReply, "bot");
  }, 600);
}

// Add message bubble to chat
function addMessage(text, sender) {
  const message = document.createElement("div");
  message.classList.add("message", sender);

  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  bubble.textContent = text;

  message.appendChild(bubble);
  chatBox.appendChild(message);

  chatBox.scrollTop = chatBox.scrollHeight;
}

// Bot replies based on input keywords
function getBotReply(input) {
  const lower = input.toLowerCase();

  if (lower.includes("facebook") || lower.includes("fb") || lower.includes("hack")) {
    return `🔐 It looks like your Facebook account may have been compromised.

👉 Please contact our partnered cybercrime response team:

🛡️ Cyber 24  
📧 Email: help@cyber24.org  
📞 Phone: +8801XXXXXXXXX  
🌐 Website: www.cyber24.org

Our team will guide you through recovery and reporting.`;
  }

  if (lower.includes("password")) {
    return "🔑 Make sure your password is strong: 8+ characters, with symbols, uppercase and numbers!";
  }

  if (lower.includes("phishing")) {
    return "⚠️ Avoid clicking unknown links. Always verify the sender and never share credentials!";
  }

  if (lower.includes("encrypt") || lower.includes("decryption")) {
    return "🔐 Use our encryption tool to secure your messages. Check the 'Encryption/Decryption' section.";
  }

  if (lower.includes("malware") || lower.includes("virus")) {
    return "🛡️ To detect malware, scan your files using trusted tools like VirusTotal or our Malware Scanner.";
  }

  if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) {
    return "👋 Hello! I’m Sizen Cyber Bot. Ask me anything about cybersecurity.";
  }

  return "🤖 I'm not sure how to respond to that yet, but I'm learning every day! Try asking about phishing, password, malware, Facebook, etc.";
}
