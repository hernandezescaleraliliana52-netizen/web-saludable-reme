document.addEventListener('DOMContentLoaded', function () {
    showSection('inicio', 'btnInicio');
});

function showSection(sectionId, buttonId) {
    const sections = document.querySelectorAll('.content-section-page');
    sections.forEach(function (section) {
        section.style.display = 'none';
    });

    const target = document.getElementById(sectionId);
    if (target) target.style.display = 'block';

    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(function (btn) {
        btn.classList.remove('active');
    });

    if (buttonId) {
        const activeBtn = document.getElementById(buttonId);
        if (activeBtn) activeBtn.classList.add('active');
    }
}

function alertMessage(msg, type) {
    const msgBox = document.getElementById('alert-message');
    if (!msgBox) return;

    msgBox.textContent = msg;

    // Antes: `alert ${type} d-block`
    msgBox.className = "alert " + type + " d-block";

    setTimeout(function () {
        msgBox.className = "alert d-none";
    }, 5000);
}

function handleContactSubmit() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.reset();
    alertMessage('¡Gracias por tu mensaje! Lo revisaremos pronto.', 'alert-success');
}
