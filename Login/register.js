// Toggle para mostrar/ocultar contraseña en registro
const toggleRegisterPassword = document.getElementById('toggleRegisterPassword');
const registerPasswordInput = document.getElementById('registerPassword');

toggleRegisterPassword.addEventListener('click', function() {
    const type = registerPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    registerPasswordInput.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

// Toggle para confirmar contraseña
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');

toggleConfirmPassword.addEventListener('click', function() {
    const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    confirmPasswordInput.setAttribute('type', type);
    this.classList.toggle('fa-eye');
    this.classList.toggle('fa-eye-slash');
});

// Manejar envío del formulario de registro
const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    
    // Validaciones
    if (!terms) {
        showMessage('Debes aceptar los términos y condiciones', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Las contraseñas no coinciden', 'error');
        return;
    }
    
    // Obtener usuarios existentes
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Verificar si el email ya existe
    if (users.find(u => u.email === email)) {
        showMessage('Este correo ya está registrado', 'error');
        return;
    }
    
    // Crear nuevo usuario
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    // Guardar usuario
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Mensaje de éxito
    showMessage('¡Cuenta creada exitosamente! Redirigiendo al login...', 'success');
    
    // Redirigir al login después de 2 segundos
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
});

// Botones de redes sociales
document.querySelector('.btn-social.google').addEventListener('click', function() {
    showMessage('Registro con Google - Funcionalidad en desarrollo', 'info');
});

document.querySelector('.btn-social.facebook').addEventListener('click', function() {
    showMessage('Registro con Facebook - Funcionalidad en desarrollo', 'info');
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
    const form = document.getElementById('registerForm');
    form.parentNode.insertBefore(messageBox, form);
    
    // Remover después de 4 segundos
    setTimeout(() => {
        messageBox.remove();
    }, 4000);
}