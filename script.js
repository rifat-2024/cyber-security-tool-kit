let failedAttempts = 0;
let freezeTime = 0;

function handleLogin(event) {
  event.preventDefault();

  const user = document.getElementById('username').value.trim().toLowerCase();
  const pass = document.getElementById('password').value;
  const errorMsg = document.getElementById('error-msg');
  const loginBtn = document.getElementById('loginBtn');

  if (freezeTime > 0) {
    errorMsg.innerText = `⛔ Login disabled for ${freezeTime} seconds`;
    return;
  }

  // ✅ Correct username/password
  if (user === 'rifatbin406' && pass === 'pass123456') {
    alert('✅ Login successful!');
    window.location.href = 'home.html';
  } else {
    failedAttempts++;
    errorMsg.innerText = `❌ Wrong credentials! Attempt ${failedAttempts}/3`;

    if (failedAttempts === 3) {
      freezeTime = 30; // 30 seconds freeze
      lockLogin(loginBtn, errorMsg);
    } else if (failedAttempts === 6) {
      freezeTime = 1800; // 30 minutes freeze
      lockLogin(loginBtn, errorMsg);
    }
  }
}

function lockLogin(button, msg) {
  button.disabled = true;
  const interval = setInterval(() => {
    freezeTime--;
    msg.innerText = `🚫 Locked! Please wait ${freezeTime} sec`;
    if (freezeTime <= 0) {
      clearInterval(interval);
      msg.innerText = '';
      button.disabled = false;
    }
  }, 1000);
}

function toggleForm() {
  const title = document.getElementById('form-title');
  const form = document.getElementById('loginForm');
  title.innerText = "Create a Sizen Sifen Account 📝";
  form.innerHTML = `
    <input type="text" placeholder="Full Name" required />
    <input type="text" placeholder="Username" required />
    <input type="email" placeholder="Email" required />
    <input type="password" placeholder="Password" required />
    <button type="submit">Sign Up</button>
    <p class="switch-link">Already have an account? <a href="#" onclick="location.reload()">Login</a></p>
  `;
}
