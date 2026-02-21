const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

const setError = (element, message) => {
    const parent = element.parentElement;
    const errorIcon = parent.querySelector('.error-icon');
    const errorMsg = parent.querySelector('.error-msg');

    element.classList.add('border-error');
    element.classList.remove('border-white');
    errorIcon.classList.remove('hidden');
    errorMsg.classList.remove('hidden');
    errorMsg.innerText = message;
};

const setSuccess = (element) => {
    const parent = element.parentElement;
    const errorIcon = parent.querySelector('.error-icon');
    const errorMsg = parent.querySelector('.error-msg');

    element.classList.remove('border-error');
    element.classList.add('border-white');
    errorIcon.classList.add('hidden');
    errorMsg.classList.add('hidden');
};

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (nameInput.value.trim() === '') {
        setError(nameInput, 'Sorry, name cannot be empty');
        isValid = false;
    } else {
        setSuccess(nameInput);
    }

    if (emailInput.value.trim() === '') {
        setError(emailInput, 'Sorry, email cannot be empty');
        isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
        setError(emailInput, 'Sorry, invalid format here');
        isValid = false;
    } else {
        setSuccess(emailInput);
    }

    if (messageInput.value.trim() === '') {
        setError(messageInput, 'Sorry, message cannot be empty');
        isValid = false;
    } else {
        setSuccess(messageInput);
    }

    if (isValid) {
        alert('Message sent successfully!');
        form.reset();
    }
});