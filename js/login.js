
function validateLoginForm() {
  return true;
}

function handleEmailInvalid(event) {
  event.target.setCustomValidity('Please enter a valid email address.');
}

function handleEmailInput(event) {
  event.target.setCustomValidity('');
}

function handlePasswordInvalid(event) {
  event.target.setCustomValidity('Please enter your password.');
}

function handlePasswordInput(event) {
  event.target.setCustomValidity('');
}

function handleFormSubmit(event) {
  if (!validateLoginForm()) {
    event.preventDefault();
  }
}

function login() {
  const form = document.querySelector('#login-form');
  const emailInput = document.querySelector('#email');
  const passwordInput = document.querySelector('#password');

  // VALIDAZIONE EMAIL
  if (emailInput) {
    emailInput.addEventListener('invalid', handleEmailInvalid);
    emailInput.addEventListener('input', handleEmailInput);
  }

  // VALIDAZIONE PASSWORD
  if (passwordInput) {
    passwordInput.addEventListener('invalid', handlePasswordInvalid);
    passwordInput.addEventListener('input', handlePasswordInput);
  }

  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
}

document.addEventListener('DOMContentLoaded', login);
