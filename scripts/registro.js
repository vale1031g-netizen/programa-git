// Mostrar / Ocultar contraseña
document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', function () {
        const input = this.parentElement.querySelector('input');
        const icon = this.querySelector('i');

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.replace('fa-eye', 'fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.replace('fa-eye-slash', 'fa-eye');
        }
    });
});

// Validación del formulario
document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const terms = document.getElementById('terms');

    // Validaciones
    if (!name.value.trim()) {
        name.classList.add('input-error');
        document.getElementById('nameError').classList.remove('hidden');
        valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.classList.add('input-error');
        document.getElementById('emailError').classList.remove('hidden');
        valid = false;
    }

    if (password.value.length < 6 ||
        !/\d/.test(password.value) ||
        !/[!@#$%^&*]/.test(password.value)) 
    {
        password.classList.add('input-error');
        document.getElementById('passwordError').classList.remove('hidden');
        valid = false;
    }

    if (confirmPassword.value !== password.value) {
        confirmPassword.classList.add('input-error');
        document.getElementById('confirmError').classList.remove('hidden');
        valid = false;
    }

    if (!terms.checked) {
        document.getElementById('termsError').classList.remove('hidden');
        valid = false;
    }

    if (valid) {
        alert("Registro exitoso. Serás redirigido al inicio de sesión.");
        window.location.href = "login.html";
    }
});