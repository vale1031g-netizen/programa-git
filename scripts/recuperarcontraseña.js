// Validación del formulario
document.getElementById('recoveryForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('recoveryEmail');
    const emailError = document.getElementById('emailError');

    // Expresión regular para email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validación
    if (!emailRegex.test(email.value)) {
        email.classList.add('input-error');
        emailError.classList.remove('hidden');
        return;
    }

    // ✔ Si está bien, ocultar paso 1 y mostrar paso 2
    document.getElementById('step1').classList.add('hidden');
    document.getElementById('step2').classList.remove('hidden');

    // Cuenta regresiva simulada
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 5000);
});