function register() {
    const form = document.querySelector('#register-form');
    const emailInput = document.querySelector('#email');
    const usernameInput = document.querySelector('#username');
    const passwordInput = document.querySelector('#password');
    const confirmPasswordInput = document.querySelector('#password_confirmation');
    const errorDiv = document.querySelector('#error-message');

    let emailTimeout;
    let usernameTimeout;
    let emailTaken = false;
    let usernameTaken = false;

    // VALIDAZIONE EMAIL USERNAME DB
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    function updateErrors() {
        const messages = [];

        if (usernameTaken) {
            messages.push('Username already taken.');
        }

        if (emailTaken) {
            messages.push('Email already registered.');
        }

        if (errorDiv) {
            errorDiv.innerHTML = messages.join('<br>');
            errorDiv.style.display = messages.length > 0 ? 'block' : 'none';
        }
    }

    function onResponse(response) {
        return response.json();
    }

    function onJson(data) {
        if (data.exists) {
            document.querySelector('#' + data.field).classList.add('error');
            if (data.field === 'email') emailTaken = true;
            if (data.field === 'username') usernameTaken = true;
        } else {
            document.querySelector('#' + data.field).classList.remove('error');
            if (data.field === 'email') emailTaken = false;
            if (data.field === 'username') usernameTaken = false;
        }
        updateErrors();
    }

    function checkField(field, value) {
        return new Promise((resolve) => {
            const formData = new FormData();
            formData.append(field, value);

            fetch('hw2/public/check', {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                },
                body: formData
            })
            .then(onResponse)
            .then(onJson)
            .then(resolve);
        });
    }

    // VALIDAZIONE USERNAME
    function validateUsername() {
        const username = usernameInput.value;
        if (username.length >= 3) {
            checkField('username', username);
        }
    }
    usernameInput.addEventListener('blur', validateUsername);

    // VALIDAZIONE EMAIL
    function validateEmail() {
        const email = emailInput.value;
        if (isValidEmail(email)) {
            checkField('email', email);
        }
    }
    function handleEmailInput() {
        clearTimeout(emailTimeout);
        emailTimeout = setTimeout(validateEmail, 500);
    }

    emailInput.addEventListener('input', handleEmailInput);
    emailInput.addEventListener('blur', validateEmail);

    // INVIO DEL FORM
    function handleRegister(event) {
        event.preventDefault();
        let valid = true;
        let messages = [];

        if (!usernameInput.value || !emailInput.value || !passwordInput.value || !confirmPasswordInput.value) {
            valid = false;
            messages = ['Please fill out the form.'];
        } else {
            Promise.all([
                checkField('email', emailInput.value),
                checkField('username', usernameInput.value)
            ]);

            // VALIDAZIONE USERNAME
            if (!/^[a-zA-Z0-9]{3,}$/.test(usernameInput.value)) {
                valid = false;
                messages.push('Username: at least 3 characters, only letters and numbers.');
            }
            if (usernameTaken) {
                valid = false;
                messages.push('Username: already taken.');
            }
            // VALIDAZIONE EMAIL
            if (!isValidEmail(emailInput.value)) {
                valid = false;
                if (!emailInput.value.includes('@')) {
                    messages.push('Email: Must contain the @ symbol.');
                } else {
                    messages.push('Email: Invalid email.');
                }
            }
            if (emailTaken) {
                valid = false;
                messages.push('Email: Already registered.');
            }
            // VALIDAZIONE PASSWORD
            const password = passwordInput.value;
            if (password.length < 8) {
                valid = false;
                messages.push('Password: at least 8 characters.');
            }
            if (!/[A-Z]/.test(password)) {
                valid = false;
                messages.push('Password: at least one uppercase letter.');
            }
            if (!/[0-9]/.test(password)) {
                valid = false;
                messages.push('Password: at least one number.');
            }
            if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
                valid = false;
                messages.push('Password: at least one special character.');
            }
            if (password !== confirmPasswordInput.value) {
                valid = false;
                messages.push('Passwords do not match.');
            }
        }

        if (!valid) {
            if (errorDiv) {
                errorDiv.innerHTML = messages.join('<br>');
                errorDiv.style.display = 'block';
            }
        } else {
            if (errorDiv) {
                errorDiv.textContent = '';
                errorDiv.style.display = 'none';
            }
            form.submit();
        }
    }
    
    form.addEventListener('submit', handleRegister);
}

document.addEventListener('DOMContentLoaded', register);
