// Mostrar fecha actual en el footer
document.addEventListener('DOMContentLoaded', function() {
    const dateElement = document.getElementById('date');

    if (dateElement) {
        const currentDate = new Date().toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        dateElement.textContent = currentDate;
    }
});
