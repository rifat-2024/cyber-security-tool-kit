const inputData = document.getElementById('inputData');
const checkBtn = document.getElementById('checkBtn');
const resultSection = document.getElementById('result');
const iconDiv = resultSection.querySelector('.icon');
const messageDiv = resultSection.querySelector('.message');

const phishingKeywords = [
  'login', 'verify', 'account', 'bank', 'update', 'password', 'confirm',
  'urgent', 'security', 'click here', 'suspend', 'alert', 'ssn', 'social security',
  'redirect', 'http', 'https', 'www', '.exe', '.zip', '.scr', '.bat'
];

const blacklistDomains = [
  'bit.ly', 'tinyurl.com', 'goo.gl', 'ow.ly', 'adf.ly',
  'malicious.com', 'phishing.com', 'fakebank.com'
];

// Enable button only if user types something
inputData.addEventListener('input', () => {
  checkBtn.disabled = inputData.value.trim().length === 0;
});

function checkPhishing(text) {
  const lowerText = text.toLowerCase();

  for(const domain of blacklistDomains) {
    if(lowerText.includes(domain)) {
      return {type: 'phishing', reason: `Blacklisted domain detected: ${domain}`};
    }
  }

  let keywordCount = 0;
  phishingKeywords.forEach(word => {
    if(lowerText.includes(word)) keywordCount++;
  });

  if(keywordCount >= 2) {
    return {type: 'phishing', reason: `Multiple suspicious keywords found (${keywordCount})`};
  }

  return {type: 'safe'};
}

checkBtn.addEventListener('click', () => {
  const userInput = inputData.value.trim();

  const result = checkPhishing(userInput);

  resultSection.classList.remove('safe', 'phishing', 'warning', 'hidden');
  iconDiv.className = 'icon';

  if(result.type === 'phishing') {
    resultSection.classList.add('phishing');
    iconDiv.classList.add('phishing');
    messageDiv.textContent = `⚠️ Potential phishing/malware detected! Reason: ${result.reason}`;
  } else if(result.type === 'safe') {
    resultSection.classList.add('safe');
    iconDiv.classList.add('safe');
    messageDiv.textContent = '✅ No obvious phishing or malware detected.';
  } else {
    resultSection.classList.add('warning');
    iconDiv.classList.add('warning');
    messageDiv.textContent = '⚠️ Unable to determine the status.';
  }
});
