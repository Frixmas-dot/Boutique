// Toggle para mostrar/ocultar contraseña
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Cambiar icono
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

// Manejar envío del formulario de login
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Obtener usuarios guardados
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Buscar usuario
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Login exitoso
        if (remember) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
        }
        
        // Mostrar mensaje de éxito
        showMessage('¡Bienvenido de nuevo, ' + user.name + '!', 'success');
        
        // Redirigir después de 1.5 segundos
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 1500);
    } else {
        // Login fallido
        showMessage('Email o contraseña incorrectos', 'error');
    }
});

// Botones de redes sociales
document.querySelector('.btn-social.google').addEventListener('click', function() {
    showMessage('Login con Google - Funcionalidad en desarrollo', 'info');
});

document.querySelector('.btn-social.facebook').addEventListener('click', function() {
    showMessage('Login con Facebook - Funcionalidad en desarrollo', 'info');
});

// Función para mostrar mensajes
function showMessage(message, type) {
    // Remover mensaje anterior si existe
    const existingMessage = document.querySelector('.message-box');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Crear nuevo mensaje
    const messageBox = document.createElement('div');
    messageBox.className = `message-box ${type}`;
    messageBox.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Insertar antes del formulario
    const form = document.getElementById('loginForm');
    form.parentNode.insertBefore(messageBox, form);
    
    // Remover después de 4 segundos
    setTimeout(() => {
        messageBox.remove();
    }, 4000);
}