// Gestión de tareas para el Planificador de Feria

import { 
    getTasks, 
    saveTasks, 
    addTask as storageAddTask,
    updateTask as storageUpdateTask,
    deleteTask as storageDeleteTask,
    toggleTask as storageToggleTask
} from './storage.js';

import { 
    generateId, 
    validateTaskData, 
    sanitizeText,
    applyAllFilters,
    countPendingTasksByCategory
} from './utils.js';

// Clase principal para gestión de tareas
export class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentCategory = 'all';
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.listeners = new Set();
    }

    // Inicializar el gestor de tareas
    init() {
        this.loadTasks();
        this.loadSettings();
    }

    // Cargar tareas desde el almacenamiento
    loadTasks() {
        this.tasks = getTasks();
        this.notifyListeners();
    }

    // Cargar configuración guardada
    loadSettings() {
        // Las configuraciones se cargan desde storage.js
        this.notifyListeners();
    }

    // Obtener todas las tareas
    getAllTasks() {
        return [...this.tasks];
    }

    // Obtener tareas filtradas
    getFilteredTasks() {
        let filtered = [...this.tasks];
        
        // Filtrar por categoría
        if (this.currentCategory && this.currentCategory !== 'all') {
            filtered = filtered.filter(task => task.category === this.currentCategory);
        }
        
        // Aplicar filtros adicionales
        filtered = applyAllFilters(filtered, 'all', this.searchTerm, this.currentFilter);
        
        return filtered;
    }

    // Obtener tareas por categoría
    getTasksByCategory(category) {
        if (category === 'all') return this.tasks;
        return this.tasks.filter(task => task.category === category);
    }

    // Obtener tareas pendientes
    getPendingTasks() {
        return this.tasks.filter(task => !task.completed);
    }

    // Obtener tareas completadas
    getCompletedTasks() {
        return this.tasks.filter(task => task.completed);
    }

    // Obtener tareas por prioridad
    getTasksByPriority(priority) {
        return this.tasks.filter(task => task.priority === priority);
    }

    // Agregar nueva tarea
    addTask(taskData) {
        // Validar datos de la tarea
        const validationErrors = validateTaskData(taskData);
        if (validationErrors.length > 0) {
            throw new Error(`Errores de validación: ${validationErrors.join(', ')}`);
        }

        // Crear nueva tarea
        const newTask = {
            id: generateId(),
            title: sanitizeText(taskData.title.trim()),
            note: sanitizeText(taskData.note || ''),
            category: taskData.category,
            priority: taskData.priority,
            deadline: taskData.deadline || '',
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // Agregar al almacenamiento
        if (storageAddTask(newTask)) {
            this.tasks.push(newTask);
            this.notifyListeners();
            return newTask;
        } else {
            throw new Error('Error al guardar la tarea en el almacenamiento');
        }
    }

    // Agregar tarea rápida (desde el formulario simple)
    addQuickTask(title, priority = 'medium', category = null) {
        const taskData = {
            title: title,
            note: '',
            category: category || this.currentCategory === 'all' ? 'papeleo' : this.currentCategory,
            priority: priority,
            deadline: ''
        };

        return this.addTask(taskData);
    }

    // Actualizar tarea existente
    updateTask(taskId, updatedData) {
        const taskIndex = this.tasks.findIndex(task => task.id === taskId);
        if (taskIndex === -1) {
            throw new Error('Tarea no encontrada');
        }

        // Validar datos actualizados
        const validationErrors = validateTaskData(updatedData);
        if (validationErrors.length > 0) {
            throw new Error(`Errores de validación: ${validationErrors.join(', ')}`);
        }

        // Preparar datos actualizados
        const updatedTask = {
            ...this.tasks[taskIndex],
            ...updatedData,
            title: sanitizeText(updatedData.title.trim()),
            note: sanitizeText(updatedData.note || ''),
            updatedAt: new Date().toISOString()
        };

        // Actualizar en almacenamiento
        if (storageUpdateTask(taskId, updatedTask)) {
            this.tasks[taskIndex] = updatedTask;
            this.notifyListeners();
            return updatedTask;
        } else {
            throw new Error('Error al actualizar la tarea en el almacenamiento');
        }
    }

    // Eliminar tarea
    deleteTask(taskId) {
        if (storageDeleteTask(taskId)) {
            this.tasks = this.tasks.filter(task => task.id !== taskId);
            this.notifyListeners();
            return true;
        } else {
            throw new Error('Error al eliminar la tarea del almacenamiento');
        }
    }

    // Cambiar estado de completado de una tarea
    toggleTask(taskId) {
        if (storageToggleTask(taskId)) {
            const task = this.tasks.find(task => task.id === taskId);
            if (task) {
                task.completed = !task.completed;
                task.updatedAt = new Date().toISOString();
                this.notifyListeners();
                return task;
            }
        } else {
            throw new Error('Error al cambiar el estado de la tarea');
        }
    }

    // Marcar tarea como completada
    completeTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task && !task.completed) {
            return this.toggleTask(taskId);
        }
        return task;
    }

    // Marcar tarea como pendiente
    uncompleteTask(taskId) {
        const task = this.tasks.find(task => task.id === taskId);
        if (task && task.completed) {
            return this.toggleTask(taskId);
        }
        return task;
    }

    // Cambiar prioridad de una tarea
    changeTaskPriority(taskId, newPriority) {
        const validPriorities = ['low', 'medium', 'high'];
        if (!validPriorities.includes(newPriority)) {
            throw new Error('Prioridad inválida');
        }

        return this.updateTask(taskId, { priority: newPriority });
    }

    // Cambiar categoría de una tarea
    changeTaskCategory(taskId, newCategory) {
        const validCategories = ['papeleo', 'implementos', 'ventas', 'marketing', 'logistica', 'post'];
        if (!validCategories.includes(newCategory)) {
            throw new Error('Categoría inválida');
        }

        return this.updateTask(taskId, { category: newCategory });
    }

    // Establecer fecha límite
    setTaskDeadline(taskId, deadline) {
        return this.updateTask(taskId, { deadline: deadline });
    }

    // Agregar nota a una tarea
    addTaskNote(taskId, note) {
        return this.updateTask(taskId, { note: note });
    }

    // Cargar tareas desde una plantilla
    loadTasksFromTemplate(templateTasks) {
        if (!Array.isArray(templateTasks)) {
            throw new Error('Formato de plantilla inválido');
        }

        // Limpiar tareas existentes
        this.tasks = [];
        saveTasks([]);

        // Agregar tareas de la plantilla
        templateTasks.forEach(taskTemplate => {
            const newTask = {
                ...taskTemplate,
                id: generateId(),
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            this.tasks.push(newTask);
        });

        // Guardar en almacenamiento
        if (saveTasks(this.tasks)) {
            this.notifyListeners();
            return this.tasks;
        } else {
            throw new Error('Error al guardar las tareas de la plantilla');
        }
    }

    // Duplicar tarea
    duplicateTask(taskId) {
        const originalTask = this.tasks.find(task => task.id === taskId);
        if (!originalTask) {
            throw new Error('Tarea no encontrada');
        }

        const duplicatedTask = {
            ...originalTask,
            id: generateId(),
            title: originalTask.title + ' (Copia)',
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        return this.addTask(duplicatedTask);
    }

    // Mover tarea a otra categoría
    moveTaskToCategory(taskId, newCategory) {
        return this.changeTaskCategory(taskId, newCategory);
    }

    // Obtener estadísticas de tareas
    getTaskStats() {
        const total = this.tasks.length;
        const completed = this.getCompletedTasks().length;
        const pending = this.getPendingTasks().length;
        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

        // Estadísticas por categoría
        const categoryStats = {};
        ['papeleo', 'implementos', 'ventas', 'marketing', 'logistica', 'post'].forEach(category => {
            const categoryTasks = this.getTasksByCategory(category);
            categoryStats[category] = {
                total: categoryTasks.length,
                completed: categoryTasks.filter(task => task.completed).length,
                pending: categoryTasks.filter(task => !task.completed).length
            };
        });

        // Estadísticas por prioridad
        const priorityStats = {};
        ['low', 'medium', 'high'].forEach(priority => {
            const priorityTasks = this.getTasksByPriority(priority);
            priorityStats[priority] = {
                total: priorityTasks.length,
                completed: priorityTasks.filter(task => task.completed).length,
                pending: priorityTasks.filter(task => !task.completed).length
            };
        });

        return {
            total,
            completed,
            pending,
            progress,
            categoryStats,
            priorityStats
        };
    }

    // Buscar tareas
    searchTasks(searchTerm) {
        this.searchTerm = searchTerm;
        this.notifyListeners();
        return this.getFilteredTasks();
    }

    // Filtrar tareas
    filterTasks(filter) {
        this.currentFilter = filter;
        this.notifyListeners();
        return this.getFilteredTasks();
    }

    // Cambiar categoría actual y filtrar tareas
    changeCategory(category) {
        this.currentCategory = category;
        this.notifyListeners();
    }

    // Obtener contadores de tareas pendientes
    getPendingCounters() {
        const counters = {};
        ['all', 'papeleo', 'implementos', 'ventas', 'marketing', 'logistica', 'post'].forEach(category => {
            counters[category] = countPendingTasksByCategory(this.tasks, category);
        });
        return counters;
    }

    // Limpiar tareas completadas
    clearCompletedTasks() {
        const completedTasks = this.getCompletedTasks();
        if (completedTasks.length === 0) {
            return 0;
        }

        this.tasks = this.getPendingTasks();
        if (saveTasks(this.tasks)) {
            this.notifyListeners();
            return completedTasks.length;
        } else {
            throw new Error('Error al limpiar tareas completadas');
        }
    }

    // Resetear todas las tareas
    resetAllTasks() {
        this.tasks = [];
        if (saveTasks([])) {
            this.notifyListeners();
            return true;
        } else {
            throw new Error('Error al resetear las tareas');
        }
    }

    // Sistema de notificaciones para listeners
    addListener(callback) {
        this.listeners.add(callback);
    }

    removeListener(callback) {
        this.listeners.delete(callback);
    }

    notifyListeners() {
        this.listeners.forEach(callback => {
            try {
                callback(this.tasks, this.getFilteredTasks());
            } catch (error) {
                console.error('Error en listener de tareas:', error);
            }
        });
    }

    // Exportar tareas a formato específico
    exportTasks(format = 'json') {
        switch (format.toLowerCase()) {
            case 'json':
                return JSON.stringify(this.tasks, null, 2);
            case 'csv':
                return this.exportToCSV();
            case 'txt':
                return this.exportToTXT();
            default:
                throw new Error('Formato de exportación no soportado');
        }
    }

    // Exportar a CSV
    exportToCSV() {
        const headers = ['ID', 'Título', 'Nota', 'Categoría', 'Prioridad', 'Fecha Límite', 'Completada', 'Creada', 'Actualizada'];
        const rows = this.tasks.map(task => [
            task.id,
            task.title,
            task.note || '',
            task.category,
            task.priority,
            task.deadline || '',
            task.completed ? 'Sí' : 'No',
            task.createdAt,
            task.updatedAt
        ]);

        const csvContent = [headers, ...rows]
            .map(row => row.map(cell => `"${cell}"`).join(','))
            .join('\n');

        return csvContent;
    }

    // Exportar a TXT
    exportToTXT() {
        let txtContent = 'PLANIFICADOR DE FERIA - LISTA DE TAREAS\n';
        txtContent += '==========================================\n\n';

        const categories = ['papeleo', 'implementos', 'ventas', 'marketing', 'logistica', 'post'];
        const categoryNames = {
            'papeleo': 'Papeleo & Permisos',
            'implementos': 'Implementos del Stand',
            'ventas': 'Ventas & Pagos',
            'marketing': 'Marketing & Marca',
            'logistica': 'Logística & Operación',
            'post': 'Post-Evento'
        };

        categories.forEach(category => {
            const categoryTasks = this.getTasksByCategory(category);
            if (categoryTasks.length > 0) {
                txtContent += `${categoryNames[category]}\n`;
                txtContent += '-'.repeat(categoryNames[category].length) + '\n';
                
                categoryTasks.forEach((task, index) => {
                    const status = task.completed ? '[✓]' : '[ ]';
                    const priority = task.priority.toUpperCase();
                    txtContent += `${index + 1}. ${status} ${task.title} (${priority})\n`;
                    
                    if (task.note) {
                        txtContent += `   Nota: ${task.note}\n`;
                    }
                    
                    if (task.deadline) {
                        txtContent += `   Fecha límite: ${task.deadline}\n`;
                    }
                    
                    txtContent += '\n';
                });
            }
        });

        const stats = this.getTaskStats();
        txtContent += `\nESTADÍSTICAS\n`;
        txtContent += `============\n`;
        txtContent += `Total de tareas: ${stats.total}\n`;
        txtContent += `Completadas: ${stats.completed}\n`;
        txtContent += `Pendientes: ${stats.pending}\n`;
        txtContent += `Progreso: ${stats.progress}%\n`;

        return txtContent;
    }
}
