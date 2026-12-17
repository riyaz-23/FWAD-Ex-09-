const form = document.getElementById('registrationForm');
const confirmationBox = document.getElementById('confirmationBox');
const confirmationText = document.getElementById('confirmationText');

function setError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
}

function clearErrors() {
    ['nameError', 'emailError', 'phoneError', 'roleError', 'trackError', 'termsError'].forEach((id) => {
        setError(id, '');
    });
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearErrors();
    confirmationBox.hidden = true;

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const role = document.getElementById('role').value;
    const track = document.getElementById('track').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;

    let isValid = true;

    if (fullName.length < 2) {
        setError('nameError', 'Please enter your full name.');
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        setError('emailError', 'Please enter a valid email address.');
        isValid = false;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
        setError('phoneError', 'Please enter a valid 10-digit phone number.');
        isValid = false;
    }

    if (!role) {
        setError('roleError', 'Please select your role.');
        isValid = false;
    }

    if (!track) {
        setError('trackError', 'Please choose a preferred track.');
        isValid = false;
    }

    if (!agreeTerms) {
        setError('termsError', 'You must accept the event guidelines to register.');
        isValid = false;
    }

    if (!isValid) return;

    const passId = 'TP26-' + Math.floor(100000 + Math.random() * 900000);
    confirmationText.textContent =
        `Thank you, ${fullName}! Your seat for "${track}" (${role}) is reserved. ` +
        `Pass ID: ${passId}. Confirmation sent to ${email}.`;
    confirmationBox.hidden = false;
    confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    form.reset();
});