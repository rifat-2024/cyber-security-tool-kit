const inputText = document.getElementById('inputText');
const secretKey = document.getElementById('secretKey');
const outputText = document.getElementById('outputText');
const encryptBtn = document.getElementById('encryptBtn');
const decryptBtn = document.getElementById('decryptBtn');
const copyBtn = document.getElementById('copyBtn');
const spinner = document.getElementById('spinner');
const toast = document.getElementById('toast');
const toggleThemeBtn = document.getElementById('toggleTheme');

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.style.backgroundColor = isError ? 'var(--error-color)' : 'var(--success-color)';
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function setLoading(isLoading) {
  if(isLoading) {
    spinner.classList.remove('hidden');
    encryptBtn.disabled = true;
    decryptBtn.disabled = true;
    copyBtn.disabled = true;
  } else {
    spinner.classList.add('hidden');
    encryptBtn.disabled = false;
    decryptBtn.disabled = false;
    copyBtn.disabled = false;
  }
}

encryptBtn.addEventListener('click', () => {
  const text = inputText.value.trim();
  const key = secretKey.value.trim();

  if(!text || !key) {
    showToast('Please enter both text and secret key.', true);
    return;
  }

  setLoading(true);

  setTimeout(() => { // simulate async work
    try {
      const encrypted = CryptoJS.AES.encrypt(text, key).toString();
      outputText.value = encrypted;
      showToast('Encryption successful!');
    } catch {
      showToast('Encryption failed.', true);
    }
    setLoading(false);
  }, 700);
});

decryptBtn.addEventListener('click', () => {
  const encryptedText = inputText.value.trim();
  const key = secretKey.value.trim();

  if(!encryptedText || !key) {
    showToast('Please enter both encrypted text and secret key.', true);
    return;
  }

  setLoading(true);

  setTimeout(() => {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedText, key);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
      if(!decrypted) throw new Error();
      outputText.value = decrypted;
      showToast('Decryption successful!');
    } catch {
      showToast('Decryption failed. Check your key or input.');
      outputText.value = '';
    }
    setLoading(false);
  }, 700);
});

copyBtn.addEventListener('click', () => {
  const text = outputText.value;
  if(!text) {
    showToast('Nothing to copy.', true);
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!');
  }).catch(() => {
    showToast('Copy failed.', true);
  });
});

// Dark/Light mode toggle
toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
});
