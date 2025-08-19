// Tutorial Manager para la aplicación FeriaCheck
export class TutorialManager {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 5;
        this.hasSeenTutorial = this.checkIfTutorialSeen();
    }

    // Verificar si el usuario ya vio el tutorial
    checkIfTutorialSeen() {
        return localStorage.getItem('tutorialSeen') === 'true';
    }

    // Mostrar el tutorial si es la primera vez
    showTutorialIfNeeded() {
        if (!this.hasSeenTutorial) {
            this.showTutorial();
        }
    }

    // Mostrar el tutorial
    showTutorial() {
        console.log('TutorialManager: Intentando mostrar tutorial...');
        const modal = document.getElementById('tutorialModal');
        console.log('TutorialManager: Modal encontrado:', modal);
        if (modal) {
            // Forzar a mostrarse por encima de cualquier regla !important en CSS
            modal.style.setProperty('display', 'flex', 'important');
            this.updateTutorialUI();
            this.setupDotNavigation();
            console.log('TutorialManager: Tutorial mostrado correctamente');
        } else {
            console.error('TutorialManager: No se pudo encontrar el modal del tutorial');
        }
    }

    // Ocultar el tutorial
    hideTutorial() {
        const modal = document.getElementById('tutorialModal');
        if (modal) {
            // Forzar a ocultarse sobre cualquier regla !important en CSS
            modal.style.setProperty('display', 'none', 'important');
            this.markTutorialAsSeen();
        }
    }

    // Marcar el tutorial como visto
    markTutorialAsSeen() {
        localStorage.setItem('tutorialSeen', 'true');
        this.hasSeenTutorial = true;
    }

    // Ir al siguiente paso
    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.updateTutorialUI();
        }
    }

    // Ir al paso anterior
    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateTutorialUI();
        }
    }

    // Ir a un paso específico
    goToStep(step) {
        if (step >= 1 && step <= this.totalSteps) {
            this.currentStep = step;
            this.updateTutorialUI();
        }
    }

    // Actualizar la interfaz del tutorial
    updateTutorialUI() {
        // Ocultar todos los pasos
        const steps = document.querySelectorAll('.tutorial-step');
        steps.forEach(step => step.classList.remove('active'));

        // Mostrar el paso actual
        const currentStepElement = document.querySelector(`[data-step="${this.currentStep}"]`);
        if (currentStepElement) {
            currentStepElement.classList.add('active');
        }

        // Actualizar los puntos de navegación
        const dots = document.querySelectorAll('.tutorial-dot');
        dots.forEach((dot, index) => {
            if (index + 1 === this.currentStep) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        // Actualizar botones de navegación
        const prevBtn = document.getElementById('prevStep');
        const nextBtn = document.getElementById('nextStep');

        if (prevBtn) {
            prevBtn.disabled = this.currentStep === 1;
        }

        if (nextBtn) {
            if (this.currentStep === this.totalSteps) {
                nextBtn.textContent = 'Finalizar';
                nextBtn.innerHTML = 'Finalizar <i class="fas fa-check"></i>';
            } else {
                nextBtn.textContent = 'Siguiente';
                nextBtn.innerHTML = 'Siguiente <i class="fas fa-chevron-right"></i>';
            }
        }
    }

    // Configurar event listeners para los puntos de navegación
    setupDotNavigation() {
        const dots = document.querySelectorAll('.tutorial-dot');
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToStep(index + 1);
            });
        });
    }

    // Comenzar con una plantilla
    startWithTemplate() {
        this.hideTutorial();
        // Abrir el modal de plantillas asegurando el centrado
        const templateModal = document.getElementById('templateModal');
        if (templateModal) {
            templateModal.style.setProperty('display', 'flex', 'important');
        }
    }

    // Reiniciar el tutorial (para usuarios que quieran verlo de nuevo)
    resetTutorial() {
        localStorage.removeItem('tutorialSeen');
        this.hasSeenTutorial = false;
        this.currentStep = 1;
        this.showTutorial();
    }
}

// Funciones globales para el tutorial (llamadas desde HTML)
window.showTutorial = function() {
    console.log('Función global showTutorial llamada');
    console.log('window.tutorialManager existe:', !!window.tutorialManager);
    if (window.tutorialManager) {
        console.log('Llamando a tutorialManager.showTutorial()');
        window.tutorialManager.showTutorial();
    } else {
        console.error('tutorialManager no está disponible en window');
    }
};

window.nextTutorialStep = function() {
    console.log('Función global nextTutorialStep llamada');
    console.log('window.tutorialManager existe:', !!window.tutorialManager);
    if (window.tutorialManager) {
        console.log('Paso actual:', window.tutorialManager.currentStep);
        console.log('Total de pasos:', window.tutorialManager.totalSteps);
        if (window.tutorialManager.currentStep === window.tutorialManager.totalSteps) {
            console.log('Último paso - cerrando tutorial');
            window.tutorialManager.hideTutorial();
        } else {
            console.log('Avanzando al siguiente paso');
            window.tutorialManager.nextStep();
        }
    } else {
        console.error('tutorialManager no está disponible en window');
    }
};

window.previousTutorialStep = function() {
    console.log('Función global previousTutorialStep llamada');
    console.log('window.tutorialManager existe:', !!window.tutorialManager);
    if (window.tutorialManager) {
        console.log('Paso actual:', window.tutorialManager.currentStep);
        window.tutorialManager.previousStep();
    } else {
        console.error('tutorialManager no está disponible en window');
    }
};

window.startWithTemplate = function() {
    console.log('Función global startWithTemplate llamada');
    console.log('window.tutorialManager existe:', !!window.tutorialManager);
    if (window.tutorialManager) {
        console.log('Iniciando con plantilla...');
        window.tutorialManager.startWithTemplate();
    } else {
        console.error('tutorialManager no está disponible en window');
    }
};

// Función para cerrar modales
window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.setProperty('display', 'none', 'important');
    }
};

// Función para cerrar el tutorial
window.hideTutorial = function() {
    console.log('Función global hideTutorial llamada');
    if (window.tutorialManager) {
        console.log('Cerrando tutorial...');
        window.tutorialManager.hideTutorial();
    } else {
        console.error('tutorialManager no está disponible en window');
        // Fallback: cerrar directamente el modal
        const modal = document.getElementById('tutorialModal');
        if (modal) {
            modal.style.setProperty('display', 'none', 'important');
        }
    }
};
