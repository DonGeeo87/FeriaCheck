// Funciones utilitarias para el Planificador de Feria

// Obtener el nombre de la categoría
export function getCategoryName(categoryKey) {
    const categories = {
        'papeleo': 'Papeleo',
        'implementos': 'Implementos',
        'ventas': 'Ventas',
        'marketing': 'Marketing',
        'logistica': 'Logística',
        'post': 'Post-Evento'
    };
    
    return categories[categoryKey] || categoryKey;
}

// Obtener el nombre de la prioridad
export function getPriorityName(priorityKey) {
    const priorities = {
        'high': 'Alta',
        'medium': 'Media',
        'low': 'Baja'
    };
    
    return priorities[priorityKey] || priorityKey;
}

// Obtener la clase CSS de la prioridad
export function getPriorityClass(priorityKey) {
    return `priority-${priorityKey}`;
}

// Formatear fecha
export function formatDate(dateString) {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Generar ID único
export function generateId() {
    return Date.now() + Math.random();
}

// Validar si una tarea está completa
export function isTaskComplete(task) {
    return task.completed === true;
}

// Obtener tareas completadas
export function getCompletedTasks(tasks) {
    return tasks.filter(task => isTaskComplete(task));
}

// Obtener tareas pendientes
export function getPendingTasks(tasks) {
    return tasks.filter(task => !isTaskComplete(task));
}

// Calcular progreso
export function calculateProgress(tasks) {
    if (tasks.length === 0) return 0;
    const completedCount = getCompletedTasks(tasks).length;
    return Math.round((completedCount / tasks.length) * 100);
}

// Filtrar tareas por categoría
export function filterTasksByCategory(tasks, category) {
    if (category === 'all') return tasks;
    return tasks.filter(task => task.category === category);
}

// Filtrar tareas por búsqueda
export function filterTasksBySearch(tasks, searchTerm) {
    if (!searchTerm) return tasks;
    const term = searchTerm.toLowerCase();
    return tasks.filter(task => 
        task.title.toLowerCase().includes(term) || 
        (task.note && task.note.toLowerCase().includes(term))
    );
}

// Filtrar tareas por estado/prioridad
export function filterTasksByFilter(tasks, filter) {
    switch (filter) {
        case 'pending':
            return getPendingTasks(tasks);
        case 'completed':
            return getCompletedTasks(tasks);
        case 'high':
        case 'medium':
        case 'low':
            return tasks.filter(task => task.priority === filter);
        default:
            return tasks;
    }
}

// Aplicar todos los filtros
export function applyAllFilters(tasks, category, searchTerm, filter) {
    let filteredTasks = tasks;
    
    // Filtrar por categoría
    filteredTasks = filterTasksByCategory(filteredTasks, category);
    
    // Filtrar por búsqueda
    filteredTasks = filterTasksBySearch(filteredTasks, searchTerm);
    
    // Filtrar por estado/prioridad
    filteredTasks = filterTasksByFilter(filteredTasks, filter);
    
    return filteredTasks;
}

// Contar tareas pendientes por categoría
export function countPendingTasksByCategory(tasks, category) {
    if (category === 'all') {
        return getPendingTasks(tasks).length;
    }
    return tasks.filter(task => task.category === category && !isTaskComplete(task)).length;
}

// Validar datos de tarea
export function validateTaskData(taskData) {
    const errors = [];
    
    if (!taskData.title || taskData.title.trim() === '') {
        errors.push('El título de la tarea es obligatorio');
    }
    
    if (!taskData.category) {
        errors.push('La categoría es obligatoria');
    }
    
    if (!taskData.priority) {
        errors.push('La prioridad es obligatoria');
    }
    
    return errors;
}

// Sanitizar texto para evitar XSS
export function sanitizeText(text) {
    if (typeof text !== 'string') return '';
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');
}

// Debounce function para optimizar búsqueda
export function debounce(func, wait) {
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

// Throttle function para optimizar eventos
export function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Función para activar confeti
export function triggerConfetti() {
    if (typeof window.confetti === 'function') {
        const count = 200;
        const defaults = {
            origin: { y: 0.7 }
        };

        function fire(particleRatio, opts) {
            window.confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        fire(0.25, {
            spread: 26,
            startVelocity: 55,
        });
        
        fire(0.2, {
            spread: 60,
        });
        
        fire(0.35, {
            spread: 100,
            decay: 0.91,
            scalar: 0.8
        });
        
        fire(0.1, {
            spread: 120,
            startVelocity: 25,
            decay: 0.92,
            scalar: 1.2
        });
        
        fire(0.1, {
            spread: 120,
            startVelocity: 45,
        });
    }
}
