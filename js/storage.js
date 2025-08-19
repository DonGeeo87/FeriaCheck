// Gestión de almacenamiento local para el Planificador de Feria

import { predefinedTemplates } from '../data/templates.js';

// Claves para localStorage
const STORAGE_KEYS = {
    TASKS: 'tasks',
    TEMPLATES: 'templates',
    DARK_MODE: 'darkMode',
    CURRENT_CATEGORY: 'currentCategory',
    CURRENT_FILTER: 'currentFilter'
};

// Función para obtener datos del localStorage
function getFromStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(`Error al leer de localStorage (${key}):`, error);
        return defaultValue;
    }
}

// Función para guardar datos en localStorage
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Error al guardar en localStorage (${key}):`, error);
        return false;
    }
}

// Función para eliminar datos del localStorage
function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error(`Error al eliminar de localStorage (${key}):`, error);
        return false;
    }
}

// Función para limpiar todo el localStorage
function clearStorage() {
    try {
        localStorage.clear();
        return true;
    } catch (error) {
        console.error('Error al limpiar localStorage:', error);
        return false;
    }
}

// Gestión de tareas
export function getTasks() {
    return getFromStorage(STORAGE_KEYS.TASKS, []);
}

export function saveTasks(tasks) {
    return saveToStorage(STORAGE_KEYS.TASKS, tasks);
}

export function addTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    return saveTasks(tasks);
}

export function updateTask(taskId, updatedTask) {
    const tasks = getTasks();
    const index = tasks.findIndex(task => task.id === taskId);
    if (index !== -1) {
        tasks[index] = { ...tasks[index], ...updatedTask };
        return saveTasks(tasks);
    }
    return false;
}

export function deleteTask(taskId) {
    const tasks = getTasks();
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    return saveTasks(filteredTasks);
}

export function toggleTask(taskId) {
    const tasks = getTasks();
    const task = tasks.find(task => task.id === taskId);
    if (task) {
        task.completed = !task.completed;
        return saveTasks(tasks);
    }
    return false;
}

// Gestión de plantillas
export function getTemplates() {
    return getFromStorage(STORAGE_KEYS.TEMPLATES, {});
}

export function saveTemplates(templates) {
    return saveToStorage(STORAGE_KEYS.TEMPLATES, templates);
}

export function addTemplate(templateKey, template) {
    const templates = getTemplates();
    templates[templateKey] = template;
    return saveTemplates(templates);
}

export function updateTemplate(templateKey, updatedTemplate) {
    const templates = getTemplates();
    if (templates[templateKey]) {
        templates[templateKey] = { ...templates[templateKey], ...updatedTemplate };
        return saveTemplates(templates);
    }
    return false;
}

export function deleteTemplate(templateKey) {
    // No permitir eliminar plantillas predefinidas
    if (predefinedTemplates[templateKey]) {
        console.warn(`No se puede eliminar la plantilla predefinida: ${templateKey}`);
        return false;
    }
    
    const templates = getTemplates();
    delete templates[templateKey];
    return saveTemplates(templates);
}

export function duplicateTemplate(templateKey) {
    const templates = getTemplates();
    const template = templates[templateKey];
    if (template) {
        const newKey = templateKey + '_' + Date.now();
        const newTemplate = {
            ...template,
            name: template.name + ' (Copia)',
            tasks: template.tasks.map(task => ({
                ...task,
                id: Date.now() + Math.random()
            }))
        };
        templates[newKey] = newTemplate;
        return saveTemplates(templates);
    }
    return false;
}

// Gestión de configuración de la aplicación
export function getDarkMode() {
    return getFromStorage(STORAGE_KEYS.DARK_MODE, false);
}

export function saveDarkMode(darkMode) {
    return saveToStorage(STORAGE_KEYS.DARK_MODE, darkMode);
}

export function getCurrentCategory() {
    return getFromStorage(STORAGE_KEYS.CURRENT_CATEGORY, 'all');
}

export function saveCurrentCategory(category) {
    return saveToStorage(STORAGE_KEYS.CURRENT_CATEGORY, category);
}

export function getCurrentFilter() {
    return getFromStorage(STORAGE_KEYS.CURRENT_FILTER, 'all');
}

export function saveCurrentFilter(filter) {
    return saveToStorage(STORAGE_KEYS.CURRENT_FILTER, filter);
}

// Función para exportar todos los datos
export function exportAllData() {
    try {
        const data = {
            tasks: getTasks(),
            templates: getTemplates(),
            darkMode: getDarkMode(),
            currentCategory: getCurrentCategory(),
            currentFilter: getCurrentFilter(),
            exportDate: new Date().toISOString()
        };
        
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "feria-check-backup.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        
        return true;
    } catch (error) {
        console.error('Error al exportar datos:', error);
        return false;
    }
}

// Función para importar datos
export function importData(jsonData) {
    try {
        const data = JSON.parse(jsonData);
        
        if (data.tasks) {
            saveTasks(data.tasks);
        }
        
        if (data.templates) {
            // Solo importar plantillas personalizadas
            const customTemplates = {};
            Object.keys(data.templates).forEach(key => {
                if (!predefinedTemplates[key]) {
                    customTemplates[key] = data.templates[key];
                }
            });
            saveTemplates(customTemplates);
        }
        
        if (data.darkMode !== undefined) {
            saveDarkMode(data.darkMode);
        }
        
        if (data.currentCategory) {
            saveCurrentCategory(data.currentCategory);
        }
        
        if (data.currentFilter) {
            saveCurrentFilter(data.currentFilter);
        }
        
        return true;
    } catch (error) {
        console.error('Error al importar datos:', error);
        return false;
    }
}

// Función para resetear todos los datos
export function resetAllData() {
    try {
        clearStorage();
        return true;
    } catch (error) {
        console.error('Error al resetear datos:', error);
        return false;
    }
}

// Función para obtener estadísticas de uso
export function getStorageStats() {
    try {
        const tasks = getTasks();
        const templates = getTemplates();
        
        return {
            totalTasks: tasks.length,
            completedTasks: tasks.filter(task => task.completed).length,
            pendingTasks: tasks.filter(task => !task.completed).length,
            totalTemplates: Object.keys(templates).length,
            customTemplates: Object.keys(templates).filter(key => !predefinedTemplates[key]).length,
            storageSize: JSON.stringify(localStorage).length
        };
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        return null;
    }
}

// Función para verificar si el almacenamiento está disponible
export function isStorageAvailable() {
    try {
        const test = '__storage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (error) {
        return false;
    }
}

// Función para limpiar datos antiguos o corruptos
export function cleanupStorage() {
    try {
        const tasks = getTasks();
        const validTasks = tasks.filter(task => 
            task && 
            typeof task === 'object' && 
            task.id && 
            task.title && 
            task.category && 
            task.priority !== undefined
        );
        
        if (validTasks.length !== tasks.length) {
            console.warn(`Se limpiaron ${tasks.length - validTasks.length} tareas corruptas`);
            saveTasks(validTasks);
        }
        
        return true;
    } catch (error) {
        console.error('Error al limpiar almacenamiento:', error);
        return false;
    }
}
