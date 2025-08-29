// Elementos del DOM
const form = document.getElementById('ticketForm');
const formSection = document.getElementById('formSection');
const ticketSection = document.getElementById('ticketSection');
const submitBtn = document.getElementById('submitBtn');
const backBtn = document.getElementById('backBtn');

// Campos del formulario
const avatarInput = document.getElementById('avatar');
const avatarPreview = document.getElementById('avatarPreview');
const avatarUpload = document.getElementById('avatarUpload');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const githubInput = document.getElementById('githubUsername');

// Elementos del ticket
const ticketName = document.getElementById('ticketName');
const ticketEmail = document.getElementById('ticketEmail');
const ticketAvatar = document.getElementById('ticketAvatar');
const ticketUserName = document.getElementById('ticketUserName');
const ticketUserGithub = document.getElementById('ticketUserGithub');

// Variables globales
let selectedAvatar = null;
let formData = {};

// Expresiones regulares para validación
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const githubRegex = /^@?[a-zA-Z0-9-]+$/;

// Constantes
const MAX_FILE_SIZE = 500 * 1024; // 500KB
const ALLOWED_TYPES = ['image/jpeg', 'image/png'];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupEventListeners();
    setupAccessibility();
});

// Inicializar formulario
function initializeForm() {
    // Limpiar formulario al cargar
    form.reset();
    clearAllErrors();
    
    // Configurar navegación por teclado
    setupKeyboardNavigation();
}

// Configurar event listeners
function setupEventListeners() {
    // Event listeners del formulario
    form.addEventListener('submit', handleFormSubmit);
    avatarInput.addEventListener('change', handleAvatarChange);
    avatarUpload.addEventListener('click', () => avatarInput.click());
    avatarUpload.addEventListener('dragover', handleDragOver);
    avatarUpload.addEventListener('drop', handleDrop);
    
    // Event listeners de validación en tiempo real
    fullNameInput.addEventListener('blur', () => validateField('fullName'));
    emailInput.addEventListener('blur', () => validateField('email'));
    githubInput.addEventListener('blur', () => validateField('githubUsername'));
    
    // Event listeners de navegación por teclado
    fullNameInput.addEventListener('keydown', handleKeyNavigation);
    emailInput.addEventListener('keydown', handleKeyNavigation);
    githubInput.addEventListener('keydown', handleKeyNavigation);
    
    // Botón de regreso
    backBtn.addEventListener('click', showForm);
    
    // Event listeners para accesibilidad
    setupAccessibilityEvents();
}

// Configurar accesibilidad
function setupAccessibility() {
    // Agregar roles ARIA
    form.setAttribute('role', 'form');
    avatarUpload.setAttribute('role', 'button');
    avatarUpload.setAttribute('tabindex', '0');
    
    // Configurar anuncios para lectores de pantalla
    setupScreenReaderAnnouncements();
}

// Configurar navegación por teclado
function setupKeyboardNavigation() {
    const focusableElements = form.querySelectorAll(
        'input, button, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach((element, index) => {
        element.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && element === avatarUpload) {
                e.preventDefault();
                avatarInput.click();
            }
        });
    });
}

// Manejar navegación por teclado entre campos
function handleKeyNavigation(e) {
    const focusableElements = Array.from(form.querySelectorAll(
        'input, button, [tabindex]:not([tabindex="-1"])'
    ));
    
    const currentIndex = focusableElements.indexOf(e.target);
    
    if (e.key === 'Tab') {
        // Permitir navegación normal con Tab
        return;
    }
    
    if (e.key === 'Enter' && e.target.type !== 'submit') {
        e.preventDefault();
        const nextElement = focusableElements[currentIndex + 1];
        if (nextElement) {
            nextElement.focus();
        }
    }
}

// Manejar cambio de avatar
function handleAvatarChange(e) {
    const file = e.target.files[0];
    if (file) {
        validateAndDisplayAvatar(file);
    }
}

// Manejar drag and drop
function handleDragOver(e) {
    e.preventDefault();
    avatarUpload.classList.add('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    avatarUpload.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        validateAndDisplayAvatar(file);
        avatarInput.files = files;
    }
}

// Validar y mostrar avatar
function validateAndDisplayAvatar(file) {
    clearError('avatar');
    
    // Validar tipo de archivo
    if (!ALLOWED_TYPES.includes(file.type)) {
        showError('avatar', 'Por favor selecciona una imagen JPG o PNG.');
        return false;
    }
    
    // Validar tamaño
    if (file.size > MAX_FILE_SIZE) {
        showError('avatar', 'La imagen debe ser menor a 500KB.');
        return false;
    }
    
    // Mostrar preview
    const reader = new FileReader();
    reader.onload = function(e) {
        selectedAvatar = e.target.result;
        displayAvatarPreview(selectedAvatar);
        announceToScreenReader('Avatar cargado exitosamente');
    };
    reader.readAsDataURL(file);
    
    return true;
}

// Mostrar preview del avatar
function displayAvatarPreview(imageSrc) {
    avatarPreview.innerHTML = `
        <img src="${imageSrc}" alt="Avatar seleccionado" class="avatar-preview-image">
        <p class="upload-text">Avatar cargado</p>
        <button type="button" class="remove-avatar-btn" onclick="removeAvatar()">
            Cambiar imagen
        </button>
    `;
    avatarPreview.classList.add('has-image');
}

// Remover avatar
function removeAvatar() {
    selectedAvatar = null;
    avatarInput.value = '';
    avatarPreview.innerHTML = `
        <img src="./assets/images/icon-upload.svg" alt="Icono de subida" class="upload-icon">
        <p class="upload-text">Arrastra y suelta o haz clic para subir</p>
        <p class="upload-hint">Sube tu foto (JPG o PNG, tamaño máximo: 500KB).</p>
    `;
    avatarPreview.classList.remove('has-image');
    clearError('avatar');
}

// Manejar envío del formulario
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validar todos los campos
    const isValid = validateAllFields();
    
    if (isValid) {
        // Recopilar datos del formulario
        formData = {
            fullName: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            githubUsername: githubInput.value.trim(),
            avatar: selectedAvatar
        };
        
        // Mostrar ticket
        showTicket();
        
        // Anunciar éxito
        announceToScreenReader('Formulario enviado exitosamente. Tu boleto está listo.');
    } else {
        // Enfocar el primer campo con error
        focusFirstError();
        announceToScreenReader('Hay errores en el formulario. Por favor revisa los campos marcados.');
    }
}

// Validar todos los campos
function validateAllFields() {
    const validations = [
        validateField('fullName'),
        validateField('email'),
        validateField('githubUsername'),
        validateField('avatar')
    ];
    
    return validations.every(validation => validation);
}

// Validar campo específico
function validateField(fieldName) {
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'fullName':
            const fullName = fullNameInput.value.trim();
            if (!fullName) {
                errorMessage = 'El nombre completo es requerido.';
                isValid = false;
            } else if (fullName.length < 2) {
                errorMessage = 'El nombre debe tener al menos 2 caracteres.';
                isValid = false;
            }
            break;
            
        case 'email':
            const email = emailInput.value.trim();
            if (!email) {
                errorMessage = 'La dirección de email es requerida.';
                isValid = false;
            } else if (!emailRegex.test(email)) {
                errorMessage = 'Por favor ingresa una dirección de email válida.';
                isValid = false;
            }
            break;
            
        case 'githubUsername':
            const github = githubInput.value.trim();
            if (!github) {
                errorMessage = 'El usuario de GitHub es requerido.';
                isValid = false;
            } else if (!githubRegex.test(github.replace('@', ''))) {
                errorMessage = 'Por favor ingresa un usuario de GitHub válido.';
                isValid = false;
            }
            break;
            
        case 'avatar':
            if (!selectedAvatar) {
                errorMessage = 'Por favor sube una imagen de avatar.';
                isValid = false;
            }
            break;
    }
    
    if (isValid) {
        clearError(fieldName);
    } else {
        showError(fieldName, errorMessage);
    }
    
    return isValid;
}

// Mostrar error
function showError(fieldName, message) {
    const errorElement = document.getElementById(fieldName + 'Error');
    const inputElement = document.getElementById(fieldName);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'flex';
    }
    
    if (inputElement) {
        inputElement.classList.add('error');
        inputElement.setAttribute('aria-invalid', 'true');
    }
    
    // Anunciar error a lectores de pantalla
    announceToScreenReader(`Error en ${fieldName}: ${message}`);
}

// Limpiar error
function clearError(fieldName) {
    const errorElement = document.getElementById(fieldName + 'Error');
    const inputElement = document.getElementById(fieldName);
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    if (inputElement) {
        inputElement.classList.remove('error');
        inputElement.setAttribute('aria-invalid', 'false');
    }
}

// Limpiar todos los errores
function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    const inputElements = document.querySelectorAll('.form-input');
    
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
    
    inputElements.forEach(element => {
        element.classList.remove('error');
        element.setAttribute('aria-invalid', 'false');
    });
}

// Enfocar primer error
function focusFirstError() {
    const firstErrorInput = document.querySelector('.form-input.error');
    if (firstErrorInput) {
        firstErrorInput.focus();
    }
}

// Mostrar ticket
function showTicket() {
    // Actualizar contenido del ticket
    ticketName.textContent = formData.fullName;
    ticketEmail.textContent = formData.email;
    ticketUserName.textContent = formData.fullName;
    ticketUserGithub.textContent = formData.githubUsername.startsWith('@') 
        ? formData.githubUsername 
        : '@' + formData.githubUsername;
    
    if (formData.avatar) {
        ticketAvatar.src = formData.avatar;
    }
    
    // Ocultar formulario y mostrar ticket
    formSection.classList.add('hidden');
    ticketSection.classList.remove('hidden');
    
    // Enfocar el botón de regreso
    setTimeout(() => {
        backBtn.focus();
    }, 100);
}

// Mostrar formulario
function showForm() {
    ticketSection.classList.add('hidden');
    formSection.classList.remove('hidden');
    
    // Limpiar formulario
    form.reset();
    clearAllErrors();
    removeAvatar();
    
    // Enfocar el primer campo
    setTimeout(() => {
        fullNameInput.focus();
    }, 100);
}

// Configurar eventos de accesibilidad
function setupAccessibilityEvents() {
    // Anunciar cambios de estado
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            announceToScreenReader(`${input.name} enfocado`);
        });
        
        input.addEventListener('blur', () => {
            if (input.value.trim()) {
                announceToScreenReader(`${input.name} completado`);
            }
        });
    });
}

// Configurar anuncios para lectores de pantalla
function setupScreenReaderAnnouncements() {
    // Crear elemento para anuncios
    const announcementDiv = document.createElement('div');
    announcementDiv.setAttribute('aria-live', 'polite');
    announcementDiv.setAttribute('aria-atomic', 'true');
    announcementDiv.className = 'sr-only';
    document.body.appendChild(announcementDiv);
    
    // Función para anunciar
    window.announceToScreenReader = function(message) {
        announcementDiv.textContent = message;
        setTimeout(() => {
            announcementDiv.textContent = '';
        }, 1000);
    };
}

// Función para anunciar a lectores de pantalla
function announceToScreenReader(message) {
    if (window.announceToScreenReader) {
        window.announceToScreenReader(message);
    }
}

// Utilidades adicionales
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Validación en tiempo real con debounce
const debouncedValidation = debounce((fieldName) => {
    validateField(fieldName);
}, 300);

// Agregar validación en tiempo real
fullNameInput.addEventListener('input', () => debouncedValidation('fullName'));
emailInput.addEventListener('input', () => debouncedValidation('email'));
githubInput.addEventListener('input', () => debouncedValidation('githubUsername'));

// Exportar funciones para uso global (si es necesario)
window.removeAvatar = removeAvatar;
