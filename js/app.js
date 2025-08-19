// Aplicación principal del Planificador de Feria

import { TaskManager } from './tasks.js';
import { TemplateManager } from './templates.js';
import { TutorialManager } from './tutorial.js';
import { 
    getDarkMode, 
    saveDarkMode, 
    getTasks, 
    saveTasks, 
    getTemplates, 
    saveTemplates,
    getCurrentCategory,
    saveCurrentCategory,
    getCurrentFilter,
    saveCurrentFilter
} from './storage.js';
import { 
    getCategoryName, 
    getPriorityName, 
    getPriorityClass, 
    formatDate,
    debounce,
    triggerConfetti
} from './utils.js';

// Clase principal de la aplicación
class FeriaCheckApp {
    constructor() {
        this.taskManager = new TaskManager();
        this.templateManager = new TemplateManager();
        this.tutorialManager = new TutorialManager();
        
        // Estado de la aplicación
        this.darkMode = false;
        this.currentCategory = 'all';
        this.currentFilter = 'all';
        this.currentTaskId = null;
        
        // Elementos del DOM
        this.elements = {};
        
        // Inicializar la aplicación
        this.init();
    }
    
    // Inicializar la aplicación
    init() {
        this.initializeElements();
        this.loadSettings();
        this.initializeManagers();
        this.setupEventListeners();
        this.applyTheme();
        this.renderTemplates();
        this.renderTasks();
        this.updateProgress();
        this.updatePendingCounters();
        this.fixMobileScroll();
        // Mostrar tutorial si es la primera vez
        console.log('Inicializando tutorial...');
        this.tutorialManager.showTutorialIfNeeded();
        console.log('Tutorial inicializado');
        
        // Exponer funciones globales para el tutorial
        console.log('Exponiendo funciones globales...');
        window.exportToPDF = () => this.exportToPDF();
        window.shareWhatsApp = () => this.shareOnWhatsApp();
        window.resetApp = () => this.resetAll();
        window.openTaskModal = () => this.openAddTaskModal();
        window.showTutorial = () => this.tutorialManager.showTutorial();
        window.tutorialManager = this.tutorialManager; // Exponer el tutorialManager
        console.log('Funciones globales expuestas');
        
        console.log('Aplicación inicializada correctamente');
    }
    
    // Inicializar elementos del DOM
    initializeElements() {
        this.elements = {
            themeToggle: document.getElementById('themeToggle'),
            navLinks: document.querySelectorAll('.nav-link'),
            templateList: document.getElementById('templateList'),
            currentCategoryTitle: document.getElementById('currentCategoryTitle'),
            searchInput: document.getElementById('searchInput'),
            filterButtons: document.querySelectorAll('.filter-btn'),
            progressFill: document.getElementById('progress-fill'),
            progressText: document.getElementById('progress-text'),
            taskList: document.getElementById('taskList'),
            addTaskForm: document.getElementById('addTaskForm'),
            taskInput: document.getElementById('taskInput'),
            prioritySelect: document.getElementById('prioritySelect'),
            addTaskBtn: document.getElementById('addTaskBtn'),
            exportBtn: document.getElementById('exportBtn'),
            whatsappBtn: document.getElementById('whatsappBtn'),
            resetBtn: document.getElementById('resetBtn'),
            motivationMessage: document.getElementById('motivationMessage'),
            taskModal: document.getElementById('taskModal'),
            templateModal: document.getElementById('templateModal'),
            taskForm: document.getElementById('taskForm'),
            taskModalTitle: document.getElementById('taskModalTitle'),
            taskIdInput: document.getElementById('taskId'),
            taskTitleInput: document.getElementById('taskTitle'),
            taskNoteInput: document.getElementById('taskNote'),
            taskCategorySelect: document.getElementById('taskCategory'),
            taskPrioritySelect: document.getElementById('taskPriority'),
            taskDeadlineInput: document.getElementById('taskDeadline'),
            cancelTaskBtn: document.getElementById('cancelTaskBtn'),
            closeModals: document.querySelectorAll('.close-modal'),
            newTemplateNameInput: document.getElementById('newTemplateName'),
            saveTemplateBtn: document.getElementById('saveTemplateBtn'),
            cancelTemplateBtn: document.getElementById('cancelTemplateBtn'),
            importTemplateInput: document.getElementById('importTemplateInput'),
            exportTemplateBtn: document.getElementById('exportTemplateBtn'),
            simpleSidebarToggle: document.getElementById('simpleSidebarToggle'),
            sidebarOverlay: document.getElementById('sidebarOverlay')
        };
        
        // Verificar que los elementos críticos existan
        const criticalElements = [
            'themeToggle', 'navLinks', 'templateList', 'currentCategoryTitle',
            'searchInput', 'filterButtons', 'progressFill', 'progressText',
            'taskList', 'addTaskForm', 'taskInput', 'prioritySelect', 'addTaskBtn'
        ];
        
        const missingElements = criticalElements.filter(id => !this.elements[id]);
        if (missingElements.length > 0) {
            console.warn('Elementos críticos faltantes:', missingElements);
        }
    }
    
    // Cargar configuraciones guardadas
    loadSettings() {
        this.darkMode = getDarkMode();
        this.currentCategory = getCurrentCategory();
        this.currentFilter = getCurrentFilter();
    }
    
    // Inicializar gestores
    initializeManagers() {
        this.taskManager.init();
        this.templateManager.init();
        
        // Agregar listeners para sincronización
        this.taskManager.addListener((tasks, filteredTasks) => {
            this.renderTasks();
            this.updateProgress();
            this.updatePendingCounters();
        });
        
        this.templateManager.addListener((templates) => {
            this.renderTemplates();
        });
    }
    
    // Configurar event listeners
    setupEventListeners() {
        console.log('Configurando event listeners...');
        console.log('Elementos disponibles:', Object.keys(this.elements));
        
        // Theme toggle
        if (this.elements.themeToggle) {
            console.log('Agregando listener a themeToggle');
            this.elements.themeToggle.addEventListener('click', () => this.toggleTheme());
        } else {
            console.warn('themeToggle no encontrado');
        }
        
        // Navigation
        if (this.elements.navLinks && this.elements.navLinks.length > 0) {
            console.log('Agregando listeners a navLinks');
            this.elements.navLinks.forEach(link => {
                link.addEventListener('click', () => this.handleCategoryChange(link));
            });
        } else {
            console.warn('navLinks no encontrado o vacío');
        }
        
        // Search
        if (this.elements.searchInput) {
            console.log('Agregando listener a searchInput');
            this.elements.searchInput.addEventListener('input', 
                debounce((e) => this.handleSearch(e.target.value), 300)
            );
        } else {
            console.warn('searchInput no encontrado');
        }
        
        // Filters
        if (this.elements.filterButtons && this.elements.filterButtons.length > 0) {
            console.log('Agregando listeners a filterButtons');
            this.elements.filterButtons.forEach(button => {
                button.addEventListener('click', () => this.handleFilterChange(button));
            });
        } else {
            console.warn('filterButtons no encontrado o vacío');
        }
        
        // Quick add task form
        if (this.elements.addTaskForm) {
            console.log('Agregando listener a addTaskForm');
            this.elements.addTaskForm.addEventListener('submit', (e) => this.handleQuickTaskSubmit(e));
        } else {
            console.warn('addTaskForm no encontrado');
        }
        
        // Add task button
        if (this.elements.addTaskBtn) {
            console.log('Agregando listener a addTaskBtn');
            this.elements.addTaskBtn.addEventListener('click', () => this.openAddTaskModal());
        } else {
            console.warn('addTaskBtn no encontrado');
        }
        
        // Task form modal
        if (this.elements.taskForm) {
            console.log('Agregando listener a taskForm');
            this.elements.taskForm.addEventListener('submit', (e) => this.handleTaskSubmit(e));
        } else {
            console.warn('taskForm no encontrado');
        }
        if (this.elements.cancelTaskBtn) {
            console.log('Agregando listener a cancelTaskBtn');
            this.elements.cancelTaskBtn.addEventListener('click', () => this.closeTaskModal());
        } else {
            console.warn('cancelTaskBtn no encontrado');
        }
        
        // Close modals
        if (this.elements.closeModals && this.elements.closeModals.length > 0) {
            console.log('Agregando listeners a closeModals');
            this.elements.closeModals.forEach(button => {
                button.addEventListener('click', () => this.closeAllModals());
            });
        } else {
            console.warn('closeModals no encontrado o vacío');
        }
        
        // Export and actions
        if (this.elements.exportBtn) {
            console.log('Agregando listener a exportBtn');
            this.elements.exportBtn.addEventListener('click', () => this.exportToPDF());
        } else {
            console.warn('exportBtn no encontrado');
        }
        if (this.elements.whatsappBtn) {
            console.log('Agregando listener a whatsappBtn');
            this.elements.whatsappBtn.addEventListener('click', () => this.shareOnWhatsApp());
        } else {
            console.warn('whatsappBtn no encontrado');
        }
        if (this.elements.resetBtn) {
            console.log('Agregando listener a resetBtn');
            this.elements.resetBtn.addEventListener('click', () => this.resetAll());
        } else {
            console.warn('resetBtn no encontrado');
        }
        
        // Template actions
        if (this.elements.saveTemplateBtn) {
            console.log('Agregando listener a saveTemplateBtn');
            this.elements.saveTemplateBtn.addEventListener('click', () => this.saveCurrentAsTemplate());
        } else {
            console.warn('saveTemplateBtn no encontrado');
        }
        if (this.elements.cancelTemplateBtn) {
            console.log('Agregando listener a cancelTemplateBtn');
            this.elements.cancelTemplateBtn.addEventListener('click', () => this.closeTemplateModal());
        } else {
            console.warn('cancelTemplateBtn no encontrado');
        }
        if (this.elements.importTemplateInput) {
            console.log('Agregando listener a importTemplateInput');
            this.elements.importTemplateInput.addEventListener('change', (e) => this.handleTemplateImport(e));
        } else {
            console.warn('importTemplateInput no encontrado');
        }
        if (this.elements.exportTemplateBtn) {
            console.log('Agregando listener a exportTemplateBtn');
            this.elements.exportTemplateBtn.addEventListener('click', () => this.exportCurrentTemplate());
        } else {
            console.warn('exportTemplateBtn no encontrado');
        }
        
        // Sidebar toggle
        if (this.elements.simpleSidebarToggle) {
            console.log('Agregando listener a simpleSidebarToggle');
            this.elements.simpleSidebarToggle.addEventListener('click', () => this.toggleSidebar());
        } else {
            console.warn('simpleSidebarToggle no encontrado');
        }
        
        // Sidebar overlay
        if (this.elements.sidebarOverlay) {
            console.log('Agregando listener a sidebarOverlay');
            this.elements.sidebarOverlay.addEventListener('click', () => this.closeSidebar());
        } else {
            console.warn('sidebarOverlay no encontrado');
        }
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
        
        // Window resize
        window.addEventListener('resize', () => this.fixMobileScroll());
        
        console.log('Event listeners configurados correctamente');
    }
    
    // Manejar cambio de categoría
    handleCategoryChange(link) {
        this.elements.navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        this.currentCategory = link.dataset.category;
        
        // Verificar que el elemento existe antes de acceder a él
        if (this.elements.currentCategoryTitle) {
            this.elements.currentCategoryTitle.textContent = link.querySelector('span').textContent;
        }
        
        saveCurrentCategory(this.currentCategory);
        
        // Cambiar categoría en el TaskManager
        if (this.taskManager && typeof this.taskManager.changeCategory === 'function') {
            this.taskManager.changeCategory(this.currentCategory);
        }
        
        // Renderizar las tareas con la nueva categoría
        this.renderTasks();
    }
    
    // Manejar búsqueda
    handleSearch(searchTerm) {
        this.taskManager.searchTasks(searchTerm);
    }
    
    // Manejar cambio de filtro
    handleFilterChange(button) {
        this.elements.filterButtons.forEach(b => b.classList.remove('active'));
        button.classList.add('active');
        
        this.currentFilter = button.dataset.filter;
        saveCurrentFilter(this.currentFilter);
        this.taskManager.filterTasks(this.currentFilter);
    }
    
    // Manejar envío de tarea rápida
    handleQuickTaskSubmit(e) {
        e.preventDefault();
        const text = this.elements.taskInput.value.trim();
        if (text) {
            try {
                this.taskManager.addQuickTask(
                    text, 
                    this.elements.prioritySelect.value,
                    this.currentCategory === 'all' ? null : this.currentCategory
                );
                this.elements.taskInput.value = '';
                this.elements.taskInput.focus();
            } catch (error) {
                this.showToast(error.message, 'error');
            }
        }
    }
    
    // Abrir modal de agregar tarea
    openAddTaskModal() {
        this.elements.taskModalTitle.textContent = "Agregar Tarea";
        this.elements.taskIdInput.value = '';
        this.elements.taskTitleInput.value = '';
        this.elements.taskNoteInput.value = '';
        this.elements.taskCategorySelect.value = this.currentCategory === 'all' ? 'papeleo' : this.currentCategory;
        this.elements.taskPrioritySelect.value = 'medium';
        this.elements.taskDeadlineInput.value = '';
        this.elements.taskModal.classList.add('show');
        this.elements.taskTitleInput.focus();
    }
    
    // Abrir modal de editar tarea
    openEditTaskModal(task) {
        this.elements.taskModalTitle.textContent = "Editar Tarea";
        this.elements.taskIdInput.value = task.id;
        this.elements.taskTitleInput.value = task.title;
        this.elements.taskNoteInput.value = task.note || '';
        this.elements.taskCategorySelect.value = task.category;
        this.elements.taskPrioritySelect.value = task.priority;
        this.elements.taskDeadlineInput.value = task.deadline || '';
        this.elements.taskModal.classList.add('show');
        this.elements.taskTitleInput.focus();
    }
    
    // Manejar envío del formulario de tarea
    handleTaskSubmit(e) {
        e.preventDefault();
        const id = this.elements.taskIdInput.value;
        const taskData = {
            title: this.elements.taskTitleInput.value.trim(),
            note: this.elements.taskNoteInput.value.trim(),
            category: this.elements.taskCategorySelect.value,
            priority: this.elements.taskPrioritySelect.value,
            deadline: this.elements.taskDeadlineInput.value
        };
        
        try {
            if (id) {
                // Editar tarea existente
                this.taskManager.updateTask(Number(id), taskData);
                this.showToast('Tarea actualizada exitosamente', 'success');
            } else {
                // Agregar nueva tarea
                this.taskManager.addTask(taskData);
                this.showToast('Tarea agregada exitosamente', 'success');
            }
            this.closeTaskModal();
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    // Cerrar modal de tarea
    closeTaskModal() {
        this.elements.taskModal.classList.remove('show');
    }
    
    // Cerrar todos los modales
    closeAllModals() {
        this.elements.taskModal.classList.remove('show');
        this.elements.templateModal.classList.remove('show');
    }
    
    // Cerrar modal de plantilla
    closeTemplateModal() {
        this.elements.templateModal.classList.remove('show');
    }
    
    // Guardar plantilla actual
    saveCurrentAsTemplate() {
        const name = this.elements.newTemplateNameInput.value.trim();
        if (!name) {
            this.showToast('Por favor, ingresa un nombre para la plantilla.', 'warning');
            return;
        }
        
        try {
            const tasks = this.taskManager.getAllTasks();
            this.templateManager.createTemplateFromTasks(name, tasks);
            this.showToast('Plantilla guardada exitosamente', 'success');
            this.closeTemplateModal();
            this.elements.newTemplateNameInput.value = '';
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    // Manejar importación de plantilla
    handleTemplateImport(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                this.templateManager.importTemplateFromJSON(event.target.result);
                this.showToast('Plantilla importada exitosamente', 'success');
            } catch (error) {
                this.showToast(error.message, 'error');
            }
        };
        reader.readAsText(file);
    }
    
    // Exportar plantilla actual
    exportCurrentTemplate() {
        const tasks = this.taskManager.getAllTasks();
        if (tasks.length === 0) {
            this.showToast('No hay tareas para exportar.', 'warning');
            return;
        }
        
        try {
            const template = {
                name: "Mi Plantilla",
                tasks: tasks.map(task => ({
                    title: task.title,
                    note: task.note || '',
                    category: task.category,
                    priority: task.priority,
                    deadline: task.deadline || ''
                }))
            };
            
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(template, null, 2));
            const downloadAnchorNode = document.createElement('a');
            downloadAnchorNode.setAttribute("href", dataStr);
            downloadAnchorNode.setAttribute("download", "plantilla.json");
            document.body.appendChild(downloadAnchorNode);
            downloadAnchorNode.click();
            downloadAnchorNode.remove();
            
            this.showToast('Plantilla exportada exitosamente', 'success');
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    // Toggle sidebar
    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = this.elements.sidebarOverlay;
        
        sidebar.classList.toggle('open');
        overlay.classList.toggle('show');
        
        // Better scroll management for mobile
        if (sidebar.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
    }
    
    // Cerrar sidebar
    closeSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = this.elements.sidebarOverlay;
        
        if (sidebar && overlay) {
            sidebar.classList.remove('open');
            overlay.classList.remove('show');
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
    }
    
    // Manejar clic fuera del sidebar en móvil
    handleOutsideClick(e) {
        const sidebar = document.querySelector('.sidebar');
        const sidebarToggle = this.elements.simpleSidebarToggle;
        
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('open') && 
            !sidebar.contains(e.target) && 
            !sidebarToggle.contains(e.target)) {
            
            this.closeSidebar();
        }
    }
    
    // Fix mobile scroll issues
    fixMobileScroll() {
        if (window.innerWidth <= 768) {
            // Enable touch scrolling on mobile
            document.body.style.webkitOverflowScrolling = 'touch';
            document.documentElement.style.webkitOverflowScrolling = 'touch';
            
            // Ensure main content can scroll
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.style.webkitOverflowScrolling = 'touch';
            }
        }
    }
    
    // Toggle theme
    toggleTheme() {
        this.darkMode = !this.darkMode;
        saveDarkMode(this.darkMode);
        this.applyTheme();
    }
    
    // Aplicar tema
    applyTheme() {
        console.log('Aplicando tema:', this.darkMode ? 'oscuro' : 'claro');
        
        if (this.darkMode) {
            document.body.classList.add('dark-mode');
            this.elements.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            console.log('Tema oscuro aplicado');
        } else {
            document.body.classList.remove('dark-mode');
            this.elements.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            console.log('Tema claro aplicado');
        }
        
        // Verificar que la clase se aplicó correctamente
        console.log('Clases del body:', document.body.className);
    }
    
    // Renderizar plantillas
    renderTemplates() {
        console.log('Renderizando plantillas...');
        const templates = this.templateManager.getAllTemplates();
        console.log('Plantillas disponibles:', templates);
        console.log('Número de plantillas:', Object.keys(templates).length);
        
        this.elements.templateList.innerHTML = '';
        
        if (Object.keys(templates).length === 0) {
            console.log('No hay plantillas para mostrar');
            this.elements.templateList.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">No hay plantillas disponibles.</p>';
            return;
        }
        
        Object.keys(templates).forEach(key => {
            const template = templates[key];
            console.log(`Renderizando plantilla: ${key} - ${template.name}`);
            const li = document.createElement('li');
            li.className = 'template-item';
            li.innerHTML = `
                <span>${template.name}</span>
                <div class="template-actions">
                    <button class="template-action" data-action="load" data-template="${key}">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="template-action" data-action="duplicate" data-template="${key}">
                        <i class="fas fa-copy"></i>
                    </button>
                    <button class="template-action" data-action="delete" data-template="${key}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            this.elements.templateList.appendChild(li);
            
            // Add event listeners
            li.querySelector('[data-action="load"]').addEventListener('click', () => {
                this.loadTemplate(key);
            });
            
            li.querySelector('[data-action="duplicate"]').addEventListener('click', () => {
                this.duplicateTemplate(key);
            });
            
            li.querySelector('[data-action="delete"]').addEventListener('click', () => {
                this.deleteTemplate(key);
            });
        });
        
        console.log('Plantillas renderizadas correctamente');
    }
    
    // Cargar plantilla
    loadTemplate(templateKey) {
        try {
            const templateTasks = this.templateManager.loadTemplate(templateKey);
            this.taskManager.loadTasksFromTemplate(templateTasks);
            this.showToast('Plantilla cargada exitosamente', 'success');
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    // Duplicar plantilla
    duplicateTemplate(templateKey) {
        try {
            this.templateManager.duplicateTemplate(templateKey);
            this.showToast('Plantilla duplicada exitosamente', 'success');
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    // Eliminar plantilla
    deleteTemplate(templateKey) {
        try {
            this.templateManager.deleteTemplate(templateKey);
            this.showToast('Plantilla eliminada exitosamente', 'success');
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    // Renderizar tareas
    renderTasks() {
        const filteredTasks = this.taskManager.getFilteredTasks();
        this.elements.taskList.innerHTML = '';
        
        if (filteredTasks.length === 0) {
            this.elements.taskList.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">No hay tareas que coincidan con los filtros.</p>';
            return;
        }
        
        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
                <div class="task-content">
                    <div class="task-title ${task.completed ? 'completed' : ''}">${task.title}</div>
                    <div class="task-meta">
                        <span><i class="fas fa-tag"></i> ${getCategoryName(task.category)}</span>
                        <span class="${getPriorityClass(task.priority)}"><i class="fas fa-exclamation-circle"></i> ${getPriorityName(task.priority)}</span>
                        ${task.deadline ? `<span><i class="fas fa-calendar"></i> ${formatDate(task.deadline)}</span>` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-edit" data-id="${task.id}"><i class="fas fa-edit"></i></button>
                    <button class="task-delete" data-id="${task.id}"><i class="fas fa-trash"></i></button>
                </div>
            `;
            
            this.elements.taskList.appendChild(li);
            
            // Add event listeners
            li.querySelector('.task-checkbox').addEventListener('change', (e) => {
                this.toggleTask(Number(e.target.dataset.id));
            });
            
            li.querySelector('.task-delete').addEventListener('click', (e) => {
                this.deleteTask(Number(e.currentTarget.dataset.id));
            });
            
            li.querySelector('.task-edit').addEventListener('click', (e) => {
                const task = this.taskManager.getAllTasks().find(t => t.id === Number(e.currentTarget.dataset.id));
                if (task) {
                    this.openEditTaskModal(task);
                }
            });
        });
    }
    
    // Toggle tarea
    toggleTask(taskId) {
        try {
            this.taskManager.toggleTask(taskId);
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    }
    
    // Eliminar tarea
    deleteTask(taskId) {
        if (confirm("¿Estás seguro de que quieres eliminar esta tarea?")) {
            try {
                this.taskManager.deleteTask(taskId);
                this.showToast('Tarea eliminada exitosamente', 'success');
            } catch (error) {
                this.showToast(error.message, 'error');
            }
        }
    }
    
    // Actualizar progreso
    updateProgress() {
        const stats = this.taskManager.getTaskStats();
        
        if (stats.total === 0) {
            this.elements.progressFill.style.width = '0%';
            this.elements.progressFill.textContent = '0%';
            this.elements.progressText.textContent = '0%';
            this.elements.motivationMessage.classList.remove('show');
            return;
        }
        
        this.elements.progressFill.style.width = `${stats.progress}%`;
        this.elements.progressFill.textContent = `${stats.progress}%`;
        this.elements.progressText.textContent = `${stats.progress}%`;
        
        // Show motivation message if all tasks are completed
        if (stats.completed === stats.total && stats.total > 0) {
            this.elements.motivationMessage.classList.add('show');
            triggerConfetti();
        } else {
            this.elements.motivationMessage.classList.remove('show');
        }
    }
    
    // Actualizar contadores pendientes
    updatePendingCounters() {
        const counters = this.taskManager.getPendingCounters();
        
        Object.keys(counters).forEach(category => {
            const counterElement = document.getElementById(`${category}-pending-counter`);
            if (counterElement) {
                counterElement.textContent = counters[category];
            }
        });
    }
    
    // Método para exportar a PDF
    exportToPDF() {
        try {
            const { jsPDF } = window.jspdf;
            
            const doc = new jsPDF();
            
            // Add title
            doc.setFontSize(22);
            doc.setTextColor(106, 17, 203);
            doc.text('Planificador de Feria o Evento', 105, 20, null, null, 'center');
            
            // Add date
            const date = new Date();
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text(`Generado el: ${date.toLocaleDateString('es-ES')}`, 105, 30, null, null, 'center');
            
            // Add progress
            const stats = this.taskManager.getTaskStats();
            doc.setFontSize(16);
            doc.text(`Progreso: ${stats.progress}% (${stats.completed}/${stats.total} tareas)`, 20, 45);
            
            // Add tasks by category
            doc.setFontSize(14);
            let yPosition = 60;
            
            if (stats.total === 0) {
                doc.text('No hay tareas en la lista', 20, yPosition);
            } else {
                const categories = [
                    { key: 'papeleo', name: 'Papeleo & Permisos' },
                    { key: 'implementos', name: 'Implementos del Stand' },
                    { key: 'ventas', name: 'Ventas & Pagos' },
                    { key: 'marketing', name: 'Marketing & Marca' },
                    { key: 'logistica', name: 'Logística & Operación' },
                    { key: 'post', name: 'Post-Evento' }
                ];
                
                categories.forEach(category => {
                    const categoryTasks = this.taskManager.getTasksByCategory(category.key);
                    if (categoryTasks.length > 0) {
                        if (yPosition > 270) {
                            doc.addPage();
                            yPosition = 20;
                        }
                        
                        doc.setFontSize(16);
                        doc.setTextColor(106, 17, 203);
                        doc.text(category.name, 20, yPosition);
                        yPosition += 10;
                        
                        doc.setFontSize(12);
                        doc.setTextColor(0, 0, 0);
                        
                        categoryTasks.forEach((task, index) => {
                            if (yPosition > 280) {
                                doc.addPage();
                                yPosition = 20;
                                doc.setFontSize(12);
                                doc.setTextColor(0, 0, 0);
                            }
                            
                            const status = task.completed ? '[✓]' : '[ ]';
                            const priority = getPriorityName(task.priority);
                            doc.text(`${index + 1}. ${status} ${task.title} (${priority})`, 25, yPosition);
                            yPosition += 7;
                            
                            if (task.note) {
                                doc.setFontSize(10);
                                doc.text(`   Nota: ${task.note}`, 30, yPosition);
                                yPosition += 7;
                                doc.setFontSize(12);
                            }
                        });
                        
                        yPosition += 5;
                    }
                });
            }
            
            // Save the PDF
            doc.save('planificador-feria-evento.pdf');
            this.showToast('PDF exportado exitosamente', 'success');
        } catch (error) {
            this.showToast('Error al exportar PDF: ' + error.message, 'error');
        }
    }
    
    // Método para compartir en WhatsApp
    shareOnWhatsApp() {
        const pendingTasks = this.taskManager.getPendingTasks();
        
        if (pendingTasks.length === 0) {
            this.showToast('No hay tareas pendientes para compartir.', 'warning');
            return;
        }
        
        let message = "📋 *Tareas pendientes para mi feria/evento:*\n\n";
        
        const categories = [
            { key: 'papeleo', name: 'Papeleo & Permisos' },
            { key: 'implementos', name: 'Implementos del Stand' },
            { key: 'ventas', name: 'Ventas & Pagos' },
            { key: 'marketing', name: 'Marketing & Marca' },
            { key: 'logistica', name: 'Logística & Operación' },
            { key: 'post', name: 'Post-Evento' }
        ];
        
        categories.forEach(category => {
            const categoryTasks = pendingTasks.filter(task => task.category === category.key);
            if (categoryTasks.length > 0) {
                message += `\n🔹 *${category.name}:*\n`;
                categoryTasks.forEach(task => {
                    message += `□ ${task.title}\n`;
                });
            }
        });
        
        message += "\nPlanificador de Feria o Evento";
        
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
    }
    
    // Método para resetear la aplicación
    resetAll() {
        if (confirm('¿Estás seguro de que quieres resetear todas las tareas? Esta acción no se puede deshacer.')) {
            try {
                this.taskManager.resetAllTasks();
                this.showToast('Todas las tareas han sido reseteadas', 'success');
            } catch (error) {
                this.showToast(error.message, 'error');
            }
        }
    }
    
    // Mostrar toast notification
    showToast(message, type = 'info') {
        // Remove existing toasts
        const existingToasts = document.querySelectorAll('.toast');
        existingToasts.forEach(toast => toast.remove());
        
        // Create new toast
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // Función de test para el modo oscuro (disponible en consola)
    testDarkMode() {
        console.log('=== TEST MODO OSCURO ===');
        console.log('Estado actual:', this.darkMode ? 'Oscuro' : 'Claro');
        console.log('Clases del body:', document.body.className);
        console.log('Elemento themeToggle:', this.elements.themeToggle);
        console.log('HTML del themeToggle:', this.elements.themeToggle.innerHTML);
        
        // Test cambio de tema
        console.log('Cambiando tema...');
        this.toggleTheme();
        
        setTimeout(() => {
            console.log('Después del cambio:');
            console.log('Estado actual:', this.darkMode ? 'Oscuro' : 'Claro');
            console.log('Clases del body:', document.body.className);
            console.log('HTML del themeToggle:', this.elements.themeToggle.innerHTML);
        }, 100);
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new FeriaCheckApp();
    
    // Hacer la función de test disponible globalmente para debugging
    window.testDarkMode = () => app.testDarkMode();
    window.app = app; // Para acceso completo desde consola
});
