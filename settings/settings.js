document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        window.location.href = '../index/index.html';
        return;
    }

    // Cargar datos del usuario en el formulario
    document.getElementById('name').value = user.name;
    document.getElementById('email').value = user.email;
    document.getElementById('goal').value = user.goal;
    document.getElementById('medical').value = user.medical;

    // Guardar los cambios del usuario
    document.getElementById('profile-form').addEventListener('submit', function(event) {
        event.preventDefault();

        user.name = document.getElementById('name').value;
        user.goal = document.getElementById('goal').value;
        user.medical = document.getElementById('medical').value;

        localStorage.setItem('currentUser', JSON.stringify(user));
        alert('Cambios guardados con éxito.');
    });

    // Código del menú hamburguesa
    function toggleMenu() {
        document.querySelector(".sidebar").classList.toggle("active");
        document.querySelector(".overlay").classList.toggle("active");
    }
});