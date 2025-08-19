// Gestión de plantillas para el Planificador de Feria

import { 
    getTemplates, 
    saveTemplates, 
    addTemplate as storageAddTemplate,
    updateTemplate as storageUpdateTemplate,
    deleteTemplate as storageDeleteTemplate,
    duplicateTemplate as storageDuplicateTemplate
} from './storage.js';

import { predefinedTemplates } from '../data/templates.js';
import { generateId, sanitizeText } from './utils.js';

// Clase principal para gestión de plantillas
export class TemplateManager {
    constructor() {
        this.templates = {};
        this.listeners = new Set();
    }

    // Inicializar el gestor de plantillas
    init() {
        this.loadTemplates();
        this.ensurePredefinedTemplates();
    }

    // Asegurar que las plantillas predefinidas estén disponibles
    ensurePredefinedTemplates() {
        let hasChanges = false;
        
        // Agregar plantillas predefinidas si no existen
        Object.keys(predefinedTemplates).forEach(key => {
            if (!this.templates[key]) {
                console.log(`Agregando plantilla predefinida: ${predefinedTemplates[key].name}`);
                this.templates[key] = { ...predefinedTemplates[key] };
                hasChanges = true;
            }
        });
        
        // Guardar cambios si se agregaron plantillas predefinidas
        if (hasChanges) {
            this.saveTemplates();
            console.log('Plantillas predefinidas cargadas correctamente');
        }
    }

    // Guardar plantillas en el almacenamiento
    saveTemplates() {
        saveTemplates(this.templates);
    }

    // Cargar plantillas desde el almacenamiento
    loadTemplates() {
        this.templates = getTemplates();
        this.notifyListeners();
    }

    // Obtener todas las plantillas
    getAllTemplates() {
        return { ...this.templates };
    }

    // Obtener plantillas predefinidas
    getPredefinedTemplates() {
        return { ...predefinedTemplates };
    }

    // Obtener plantillas personalizadas
    getCustomTemplates() {
        const customTemplates = {};
        Object.keys(this.templates).forEach(key => {
            if (!predefinedTemplates[key]) {
                customTemplates[key] = this.templates[key];
            }
        });
        return customTemplates;
    }

    // Obtener una plantilla específica
    getTemplate(templateKey) {
        return this.templates[templateKey] ? { ...this.templates[templateKey] } : null;
    }

    // Verificar si una plantilla es predefinida
    isPredefined(templateKey) {
        return predefinedTemplates.hasOwnProperty(templateKey);
    }

    // Verificar si una plantilla existe
    templateExists(templateKey) {
        return this.templates.hasOwnProperty(templateKey);
    }

    // Agregar nueva plantilla personalizada
    addTemplate(templateData) {
        // Validar datos de la plantilla
        const validationErrors = this.validateTemplateData(templateData);
        if (validationErrors.length > 0) {
            throw new Error(`Errores de validación: ${validationErrors.join(', ')}`);
        }

        // Generar clave única para la plantilla
        const templateKey = this.generateTemplateKey(templateData.name);

        // Crear nueva plantilla
        const newTemplate = {
            name: sanitizeText(templateData.name.trim()),
            description: sanitizeText(templateData.description || ''),
            tasks: templateData.tasks || [],
            category: templateData.category || 'general',
            tags: templateData.tags || [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            version: '1.0.0'
        };

        // Agregar al almacenamiento
        if (storageAddTemplate(templateKey, newTemplate)) {
            this.templates[templateKey] = newTemplate;
            this.notifyListeners();
            return { key: templateKey, template: newTemplate };
        } else {
            throw new Error('Error al guardar la plantilla en el almacenamiento');
        }
    }

    // Crear plantilla desde tareas existentes
    createTemplateFromTasks(name, tasks, description = '') {
        if (!Array.isArray(tasks) || tasks.length === 0) {
            throw new Error('Se requieren tareas para crear una plantilla');
        }

        const templateData = {
            name: name,
            description: description,
            tasks: tasks.map(task => ({
                title: task.title,
                note: task.note || '',
                category: task.category,
                priority: task.priority,
                deadline: task.deadline || ''
            })),
            category: 'custom',
            tags: ['personalizada']
        };

        return this.addTemplate(templateData);
    }

    // Actualizar plantilla existente
    updateTemplate(templateKey, updatedData) {
        if (!this.templateExists(templateKey)) {
            throw new Error('Plantilla no encontrada');
        }

        // No permitir actualizar plantillas predefinidas
        if (this.isPredefined(templateKey)) {
            throw new Error('No se pueden modificar las plantillas predefinidas');
        }

        // Validar datos actualizados
        const validationErrors = this.validateTemplateData(updatedData);
        if (validationErrors.length > 0) {
            throw new Error(`Errores de validación: ${validationErrors.join(', ')}`);
        }

        // Preparar datos actualizados
        const updatedTemplate = {
            ...this.templates[templateKey],
            ...updatedData,
            name: sanitizeText(updatedData.name.trim()),
            description: sanitizeText(updatedData.description || ''),
            updatedAt: new Date().toISOString()
        };

        // Actualizar en almacenamiento
        if (storageUpdateTemplate(templateKey, updatedTemplate)) {
            this.templates[templateKey] = updatedTemplate;
            this.notifyListeners();
            return updatedTemplate;
        } else {
            throw new Error('Error al actualizar la plantilla en el almacenamiento');
        }
    }

    // Eliminar plantilla
    deleteTemplate(templateKey) {
        if (!this.templateExists(templateKey)) {
            throw new Error('Plantilla no encontrada');
        }

        // No permitir eliminar plantillas predefinidas
        if (this.isPredefined(templateKey)) {
            throw new Error('No se pueden eliminar las plantillas predefinidas');
        }

        if (storageDeleteTemplate(templateKey)) {
            delete this.templates[templateKey];
            this.notifyListeners();
            return true;
        } else {
            throw new Error('Error al eliminar la plantilla del almacenamiento');
        }
    }

    // Duplicar plantilla
    duplicateTemplate(templateKey) {
        if (!this.templateExists(templateKey)) {
            throw new Error('Plantilla no encontrada');
        }

        const originalTemplate = this.templates[templateKey];
        const newName = originalTemplate.name + ' (Copia)';
        const newKey = this.generateTemplateKey(newName);

        const duplicatedTemplate = {
            ...originalTemplate,
            name: newName,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            version: '1.0.0'
        };

        // Duplicar tareas con nuevos IDs
        duplicatedTemplate.tasks = originalTemplate.tasks.map(task => ({
            ...task,
            id: generateId()
        }));

        if (storageAddTemplate(newKey, duplicatedTemplate)) {
            this.templates[newKey] = duplicatedTemplate;
            this.notifyListeners();
            return { key: newKey, template: duplicatedTemplate };
        } else {
            throw new Error('Error al duplicar la plantilla');
        }
    }

    // Cargar plantilla (aplicar tareas de la plantilla)
    loadTemplate(templateKey) {
        if (!this.templateExists(templateKey)) {
            throw new Error('Plantilla no encontrada');
        }

        const template = this.templates[templateKey];
        return template.tasks;
    }

    // Buscar plantillas
    searchTemplates(searchTerm) {
        if (!searchTerm) return this.getAllTemplates();

        const term = searchTerm.toLowerCase();
        const results = {};

        Object.keys(this.templates).forEach(key => {
            const template = this.templates[key];
            if (
                template.name.toLowerCase().includes(term) ||
                (template.description && template.description.toLowerCase().includes(term)) ||
                template.tags.some(tag => tag.toLowerCase().includes(term))
            ) {
                results[key] = template;
            }
        });

        return results;
    }

    // Filtrar plantillas por categoría
    filterTemplatesByCategory(category) {
        if (category === 'all') return this.getAllTemplates();

        const results = {};
        Object.keys(this.templates).forEach(key => {
            const template = this.templates[key];
            if (template.category === category) {
                results[key] = template;
            }
        });

        return results;
    }

    // Obtener categorías disponibles
    getAvailableCategories() {
        const categories = new Set();
        Object.values(this.templates).forEach(template => {
            if (template.category) {
                categories.add(template.category);
            }
        });
        return Array.from(categories);
    }

    // Obtener etiquetas disponibles
    getAvailableTags() {
        const tags = new Set();
        Object.values(this.templates).forEach(template => {
            if (template.tags && Array.isArray(template.tags)) {
                template.tags.forEach(tag => tags.add(tag));
            }
        });
        return Array.from(tags);
    }

    // Agregar etiqueta a una plantilla
    addTagToTemplate(templateKey, tag) {
        if (!this.templateExists(templateKey)) {
            throw new Error('Plantilla no encontrada');
        }

        if (this.isPredefined(templateKey)) {
            throw new Error('No se pueden modificar las plantillas predefinidas');
        }

        const template = this.templates[templateKey];
        if (!template.tags) {
            template.tags = [];
        }

        if (!template.tags.includes(tag)) {
            template.tags.push(tag);
            return this.updateTemplate(templateKey, { tags: template.tags });
        }

        return template;
    }

    // Remover etiqueta de una plantilla
    removeTagFromTemplate(templateKey, tag) {
        if (!this.templateExists(templateKey)) {
            throw new Error('Plantilla no encontrada');
        }

        if (this.isPredefined(templateKey)) {
            throw new Error('No se pueden modificar las plantillas predefinidas');
        }

        const template = this.templates[templateKey];
        if (template.tags && template.tags.includes(tag)) {
            template.tags = template.tags.filter(t => t !== tag);
            return this.updateTemplate(templateKey, { tags: template.tags });
        }

        return template;
    }

    // Importar plantilla desde archivo JSON
    importTemplateFromJSON(jsonData) {
        try {
            const templateData = JSON.parse(jsonData);
            
            // Validar formato de plantilla
            if (!templateData.name || !Array.isArray(templateData.tasks)) {
                throw new Error('Formato de plantilla inválido');
            }

            // Verificar si ya existe una plantilla con el mismo nombre
            const existingKey = Object.keys(this.templates).find(key => 
                this.templates[key].name === templateData.name
            );

            if (existingKey) {
                // Si existe, crear con nombre único
                templateData.name = templateData.name + ' (Importada)';
            }

            return this.addTemplate(templateData);
        } catch (error) {
            if (error.name === 'SyntaxError') {
                throw new Error('Archivo JSON inválido');
            }
            throw error;
        }
    }

    // Exportar plantilla a JSON
    exportTemplateToJSON(templateKey) {
        if (!this.templateExists(templateKey)) {
            throw new Error('Plantilla no encontrada');
        }

        const template = this.templates[templateKey];
        return JSON.stringify(template, null, 2);
    }

    // Exportar todas las plantillas
    exportAllTemplates() {
        const exportData = {
            exportDate: new Date().toISOString(),
            version: '1.0.0',
            templates: this.getAllTemplates()
        };

        return JSON.stringify(exportData, null, 2);
    }

    // Importar múltiples plantillas
    importMultipleTemplates(jsonData) {
        try {
            const importData = JSON.parse(jsonData);
            
            if (!importData.templates || !Array.isArray(importData.templates)) {
                throw new Error('Formato de importación inválido');
            }

            const results = {
                success: 0,
                errors: 0,
                details: []
            };

            importData.templates.forEach((templateData, index) => {
                try {
                    if (templateData.name && Array.isArray(templateData.tasks)) {
                        this.addTemplate(templateData);
                        results.success++;
                        results.details.push({
                            index,
                            name: templateData.name,
                            status: 'success'
                        });
                    } else {
                        results.errors++;
                        results.details.push({
                            index,
                            name: templateData.name || 'Sin nombre',
                            status: 'error',
                            message: 'Formato inválido'
                        });
                    }
                } catch (error) {
                    results.errors++;
                    results.details.push({
                        index,
                        name: templateData.name || 'Sin nombre',
                        status: 'error',
                        message: error.message
                    });
                }
            });

            return results;
        } catch (error) {
            if (error.name === 'SyntaxError') {
                throw new Error('Archivo JSON inválido');
            }
            throw error;
        }
    }

    // Obtener estadísticas de plantillas
    getTemplateStats() {
        const total = Object.keys(this.templates).length;
        const predefined = Object.keys(predefinedTemplates).length;
        const custom = total - predefined;

        const categoryStats = {};
        const tagStats = {};

        Object.values(this.templates).forEach(template => {
            // Estadísticas por categoría
            const category = template.category || 'sin-categoria';
            categoryStats[category] = (categoryStats[category] || 0) + 1;

            // Estadísticas por etiquetas
            if (template.tags && Array.isArray(template.tags)) {
                template.tags.forEach(tag => {
                    tagStats[tag] = (tagStats[tag] || 0) + 1;
                });
            }
        });

        return {
            total,
            predefined,
            custom,
            categoryStats,
            tagStats
        };
    }

    // Validar datos de plantilla
    validateTemplateData(templateData) {
        const errors = [];

        if (!templateData.name || templateData.name.trim() === '') {
            errors.push('El nombre de la plantilla es obligatorio');
        }

        if (templateData.name && templateData.name.length > 100) {
            errors.push('El nombre de la plantilla no puede exceder 100 caracteres');
        }

        if (templateData.description && templateData.description.length > 500) {
            errors.push('La descripción no puede exceder 500 caracteres');
        }

        if (templateData.tasks && !Array.isArray(templateData.tasks)) {
            errors.push('Las tareas deben ser un array');
        }

        if (templateData.tags && !Array.isArray(templateData.tags)) {
            errors.push('Las etiquetas deben ser un array');
        }

        return errors;
    }

    // Generar clave única para plantilla
    generateTemplateKey(name) {
        const baseKey = name.toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '_')
            .trim();

        let key = baseKey;
        let counter = 1;

        while (this.templateExists(key)) {
            key = `${baseKey}_${counter}`;
            counter++;
        }

        return key;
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
                callback(this.templates);
            } catch (error) {
                console.error('Error en listener de plantillas:', error);
            }
        });
    }

    // Limpiar plantillas personalizadas
    clearCustomTemplates() {
        const customKeys = Object.keys(this.templates).filter(key => 
            !this.isPredefined(key)
        );

        let deletedCount = 0;
        customKeys.forEach(key => {
            try {
                this.deleteTemplate(key);
                deletedCount++;
            } catch (error) {
                console.error(`Error al eliminar plantilla ${key}:`, error);
            }
        });

        return deletedCount;
    }

    // Resetear a plantillas predefinidas
    resetToPredefined() {
        this.templates = { ...predefinedTemplates };
        saveTemplates({});
        this.notifyListeners();
        return true;
    }
}
