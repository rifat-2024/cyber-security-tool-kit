const passwordInput = document.getElementById('passwordInput');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

const lengthReq = document.getElementById('lengthReq');
const uppercaseReq = document.getElementById('uppercaseReq');
const lowercaseReq = document.getElementById('lowercaseReq');
const numberReq = document.getElementById('numberReq');
const specialReq = document.getElementById('specialReq');

passwordInput.addEventListener('input', () => {
  const password = passwordInput.value;

  // Check requirements
  const lengthValid = password.length >= 8;
  const uppercaseValid = /[A-Z]/.test(password);
  const lowercaseValid = /[a-z]/.test(password);
  const numberValid = /[0-9]/.test(password);
  const specialValid = /[!@#$%^&*]/.test(password);

  // Update UI requirement list
  updateRequirement(lengthReq, lengthValid);
  updateRequirement(uppercaseReq, uppercaseValid);
  updateRequirement(lowercaseReq, lowercaseValid);
  updateRequirement(numberReq, numberValid);
  updateRequirement(specialReq, specialValid);

  // Calculate strength score (0-5)
  let score = 0;
  if(lengthValid) score++;
  if(uppercaseValid) score++;
  if(lowercaseValid) score++;
  if(numberValid) score++;
  if(specialValid) score++;

  // Update strength bar and text
  updateStrengthUI(score);
});

function updateRequirement(element, isValid) {
  if(isValid) {
    element.classList.add('valid');
  } else {
    element.classList.remove('valid');
  }
}

function updateStrengthUI(score) {
  const percent = (score / 5) * 100;
  strengthFill.style.width = percent + '%';

  let strength = '';
  let color = '';

  if(score <= 1) {
    strength = 'Very Weak';
    color = '#e53935'; // red
  } else if(score === 2) {
    strength = 'Weak';
    color = '#fb8c00'; // orange
  } else if(score === 3) {
    strength = 'Medium';
    color = '#fbc02d'; // yellow
  } else if(score === 4) {
    strength = 'Strong';
    color = '#43a047'; // green
  } else if(score === 5) {
    strength = 'Very Strong';
    color = '#1b5e20'; // dark green
  }

  strengthFill.style.backgroundColor = color;
  strengthText.textContent = strength;
}
