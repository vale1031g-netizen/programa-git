// Mostrar/Ocultar contraseña
document.querySelector('.toggle-password').addEventListener('click', function() {
    const input = document.getElementById('password');
    const icon = this.querySelector('i');
    if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
} else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
}
});

// Validación login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let isValid = true;

// Validar email
const email = document.getElementById('email');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email.value)) {
    email.classList.add('input-error');
    isValid = false;
} else {
    email.classList.remove('input-error');
}

// Validar contraseña
const password = document.getElementById('password');
const error = document.getElementById('passwordError');
if (password.value.length < 6 || !/\d/.test(password.value) || !/[!@#$%^&*]/.test(password.value)) {
    password.classList.add('input-error');
    error.classList.remove('hidden');
    isValid = false;
} else {
    password.classList.remove('input-error');
    error.classList.add('hidden');
}
if (isValid) {
    alert('Inicio de sesión exitoso');
    window.location.href = 'inicio2.html';
}
});