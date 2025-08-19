// Plantillas predefinidas para el Planificador de Feria
export const predefinedTemplates = {
    artesanal: {
        name: "Feria Artesanal",
        tasks: [
            // Papeleo & Permisos
            { id: 1, title: "Iniciación de actividades SII / RUT de empresa o persona natural", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 2, title: "Boleta/Factura electrónica habilitada (SII)", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 3, title: "Contrato/confirmación de stand (organizador)", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 4, title: "Comprobante de pago de stand", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 5, title: "Permiso municipal (si aplica)", note: "", category: "papeleo", priority: "medium", deadline: "", completed: false },
            { id: 6, title: "Seguro de responsabilidad civil (opcional)", note: "", category: "papeleo", priority: "low", deadline: "", completed: false },
            
            // Implementos del Stand
            { id: 7, title: "Toldo / carpa 3×3", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 8, title: "Mesas plegables", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 9, title: "Sillas / banqueta", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 10, title: "Manteles / faldones", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 11, title: "Exhibidores / percheros / bustos", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 12, title: "Extensión eléctrica y zapatilla", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 13, title: "Iluminación (focos/lamparas)", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 14, title: "Cinta doble contacto / bridas / masking", note: "", category: "implementos", priority: "low", deadline: "", completed: false },
            { id: 15, title: "Bolsas / empaques / cajas", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 16, title: "Tarjetas de presentación / flyer", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 17, title: "Kit de herramientas: tijeras, cutter, huincha, plumón", note: "", category: "implementos", priority: "low", deadline: "", completed: false },
            
            // Ventas & Pagos
            { id: 18, title: "Lector POS / SumUp / Getnet", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            { id: 19, title: "Efectivo sencillo (caja chica)", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            { id: 20, title: "Precios impresos / lista de precios", note: "", category: "ventas", priority: "medium", deadline: "", completed: false },
            { id: 21, title: "QR de pago (Transferencia)", note: "", category: "ventas", priority: "medium", deadline: "", completed: false },
            { id: 22, title: "Libreta de ventas / planilla", note: "", category: "ventas", priority: "low", deadline: "", completed: false },
            
            // Marketing & Marca
            { id: 23, title: "Letrero con logo", note: "", category: "marketing", priority: "high", deadline: "", completed: false },
            { id: 24, title: "Banner roller / pendón", note: "", category: "marketing", priority: "medium", deadline: "", completed: false },
            { id: 25, title: "Redes sociales impresas (QR Instagram/WhatsApp)", note: "", category: "marketing", priority: "medium", deadline: "", completed: false },
            { id: 26, title: "Promoción especial del día (2×1, combo, descuento)", note: "", category: "marketing", priority: "low", deadline: "", completed: false },
            
            // Logística & Operación
            { id: 27, title: "Check de traslado (furgón/auto/UBER)", note: "", category: "logistica", priority: "high", deadline: "", completed: false },
            { id: 28, title: "Inventario cargado (lista y cantidades)", note: "", category: "logistica", priority: "high", deadline: "", completed: false },
            { id: 29, title: "Agua/snacks/kit personal", note: "", category: "logistica", priority: "medium", deadline: "", completed: false },
            { id: 30, title: "Protección para lluvia/sol", note: "", category: "logistica", priority: "medium", deadline: "", completed: false },
            { id: 31, title: "Basurero y bolsas", note: "", category: "logistica", priority: "low", deadline: "", completed: false },
            
            // Post-Evento
            { id: 32, title: "Recuento de ventas e inventario remanente", note: "", category: "post", priority: "high", deadline: "", completed: false },
            { id: 33, title: "Registro de contactos y leads", note: "", category: "post", priority: "medium", deadline: "", completed: false },
            { id: 34, title: "Lecciones aprendidas (3 bullets)", note: "", category: "post", priority: "medium", deadline: "", completed: false },
            { id: 35, title: "Fotos del stand y productos", note: "", category: "post", priority: "low", deadline: "", completed: false },
            { id: 36, title: "Agradecimientos en RRSS", note: "", category: "post", priority: "low", deadline: "", completed: false }
        ]
    },
    gastronomico: {
        name: "Evento Gastronómico",
        tasks: [
            // Papeleo & Permisos
            { id: 37, title: "Resolución Sanitaria / Permiso SEREMI de Salud", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 38, title: "Manipulación de alimentos (carnet o curso)", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 39, title: "Contrato/confirmación de stand", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 40, title: "Permiso municipal / pago de derechos", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 41, title: "Boleta/Factura electrónica (SII)", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 42, title: "Seguro de responsabilidad civil (recomendado)", note: "", category: "papeleo", priority: "medium", deadline: "", completed: false },
            
            // Implementos del Stand
            { id: 43, title: "Toldo y cortavientos", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 44, title: "Mesas de trabajo y de atención", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 45, title: "Cooler/conservadora", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 46, title: "Hielos y acumuladores de frío", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 47, title: "Termómetro y control de temperatura", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 48, title: "Lavamanos portátil / bidón + jabón + toallas papel", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 49, title: "Guantes, gorros, delantal", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 50, title: "Envases desechables/biodegradables y cubiertos", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 51, title: "Servilletas / condimentos / dispensadores", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 52, title: "Extensión eléctrica y reguladores (si usan equipos)", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 53, title: "Contenedor de residuos orgánicos y no reciclables", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            
            // Ventas & Pagos
            { id: 54, title: "POS / QR / efectivo", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            { id: 55, title: "Precios visibles por porción", note: "", category: "ventas", priority: "medium", deadline: "", completed: false },
            { id: 56, title: "Costeo por receta (ficha técnica)", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            { id: 57, title: "Plan de mermas", note: "", category: "ventas", priority: "medium", deadline: "", completed: false },
            
            // Marketing & Marca
            { id: 58, title: "Menú impreso con ingredientes y alérgenos", note: "", category: "marketing", priority: "high", deadline: "", completed: false },
            { id: 59, title: "Letrero con logo y RRSS (QR)", note: "", category: "marketing", priority: "medium", deadline: "", completed: false },
            { id: 60, title: "Oferta del día / degustaciones", note: "", category: "marketing", priority: "low", deadline: "", completed: false },
            
            // Logística & Operación
            { id: 61, title: "Cadena de frío comprobada", note: "", category: "logistica", priority: "high", deadline: "", completed: false },
            { id: 62, title: "Plan de reposición", note: "", category: "logistica", priority: "high", deadline: "", completed: false },
            { id: 63, title: "Limpieza y sanitización programada", note: "", category: "logistica", priority: "high", deadline: "", completed: false },
            { id: 64, title: "Botiquín básico", note: "", category: "logistica", priority: "medium", deadline: "", completed: false },
            
            // Post-Evento
            { id: 65, title: "Cierre de caja y costo real por receta", note: "", category: "post", priority: "high", deadline: "", completed: false },
            { id: 66, title: "Feedback de clientes (3 preguntas)", note: "", category: "post", priority: "medium", deadline: "", completed: false },
            { id: 67, title: "Fotos y post en RRSS", note: "", category: "post", priority: "low", deadline: "", completed: false },
            { id: 68, title: "Ajustes a procesos (HACCP básico)", note: "", category: "post", priority: "medium", deadline: "", completed: false }
        ]
    },
    medieval: {
        name: "Feria Medieval/Temática",
        tasks: [
            // Papeleo & Permisos
            { id: 69, title: "Contrato organizador + ubicación", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 70, title: "Autorización municipal (si aplica)", note: "", category: "papeleo", priority: "medium", deadline: "", completed: false },
            { id: 71, title: "Boletas electrónicas activas", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 72, title: "Seguro responsabilidad civil (opcional)", note: "", category: "papeleo", priority: "low", deadline: "", completed: false },
            
            // Implementos del Stand
            { id: 73, title: "Toldo temático / decoración medieval", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 74, title: "Mesas, sillas y manteles rústicos", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 75, title: "Soportes para armas/escudos decorativos", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 76, title: "Percheros y ganchos reforzados", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 77, title: "Cajas de transporte con espuma", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 78, title: "Iluminación cálida (guirnaldas)", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 79, title: "Extensiones y amarras fuertes", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 80, title: "Kit de reparación (pegamentos rápidos, bridas)", note: "", category: "implementos", priority: "low", deadline: "", completed: false },
            
            // Ventas & Pagos
            { id: 81, title: "POS/QR/efectivo", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            { id: 82, title: "Listado de precios por colección", note: "", category: "ventas", priority: "medium", deadline: "", completed: false },
            { id: 83, title: "\"Combo medieval\" (pack de 3)", note: "", category: "ventas", priority: "low", deadline: "", completed: false },
            { id: 84, title: "Folleto con historia de cada pieza", note: "", category: "ventas", priority: "medium", deadline: "", completed: false },
            
            // Marketing & Marca
            { id: 85, title: "Pendón con escudo/logotipo", note: "", category: "marketing", priority: "high", deadline: "", completed: false },
            { id: 86, title: "QR a catálogo online", note: "", category: "marketing", priority: "medium", deadline: "", completed: false },
            { id: 87, title: "Cartel de \"Hecho a mano en Chile\"", note: "", category: "marketing", priority: "medium", deadline: "", completed: false },
            
            // Logística & Operación
            { id: 88, title: "Inventario por colecciones", note: "", category: "logistica", priority: "high", deadline: "", completed: false },
            { id: 89, title: "Check de seguridad (bordes, puntas)", note: "", category: "logistica", priority: "medium", deadline: "", completed: false },
            { id: 90, title: "Protección climática para madera y cuero", note: "", category: "logistica", priority: "medium", deadline: "", completed: false },
            
            // Post-Evento
            { id: 91, title: "Top 5 productos más vendidos", note: "", category: "post", priority: "medium", deadline: "", completed: false },
            { id: 92, title: "Solicitud de reseñas con QR", note: "", category: "post", priority: "low", deadline: "", completed: false },
            { id: 93, title: "Agenda de próximos eventos", note: "", category: "post", priority: "medium", deadline: "", completed: false }
        ]
    },
    servicios: {
        name: "Stand de Servicios",
        tasks: [
            // Papeleo & Permisos
            { id: 94, title: "Contrato y factura/boleta", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            { id: 95, title: "Política de datos personales (resumen)", note: "", category: "papeleo", priority: "medium", deadline: "", completed: false },
            { id: 96, title: "Portafolio y credenciales a mano", note: "", category: "papeleo", priority: "high", deadline: "", completed: false },
            
            // Implementos del Stand
            { id: 97, title: "Mesa + 2 sillas", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 98, title: "Mantel neutro y portafolios impresos", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 99, title: "Tablet/laptop con presentaciones", note: "", category: "implementos", priority: "high", deadline: "", completed: false },
            { id: 100, title: "Trípode o portamuestras", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            { id: 101, title: "Extensión eléctrica", note: "", category: "implementos", priority: "medium", deadline: "", completed: false },
            
            // Ventas & Pagos
            { id: 102, title: "POS/QR/Transferencia", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            { id: 103, title: "Lista de planes/paquetes con precios", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            { id: 104, title: "Agenda de reservas (calendario)", note: "", category: "ventas", priority: "medium", deadline: "", completed: false },
            { id: 105, title: "Formulario de leads (papel o QR)", note: "", category: "ventas", priority: "high", deadline: "", completed: false },
            
            // Marketing & Marca
            { id: 106, title: "Banner con propuesta de valor", note: "", category: "marketing", priority: "high", deadline: "", completed: false },
            { id: 107, title: "QR a web/landing", note: "", category: "marketing", priority: "medium", deadline: "", completed: false },
            { id: 108, title: "Regalo gancho (mini auditoría, checklist gratuita)", note: "", category: "marketing", priority: "low", deadline: "", completed: false },
            
            // Logística & Operación
            { id: 109, title: "Script de pitch de 30s", note: "", category: "logistica", priority: "high", deadline: "", completed: false },
            { id: 110, title: "Tarjetas de presentación", note: "", category: "logistica", priority: "medium", deadline: "", completed: false },
            { id: 111, title: "Brief de atención (preguntas clave)", note: "", category: "logistica", priority: "medium", deadline: "", completed: false },
            
            // Post-Evento
            { id: 112, title: "Seguimiento a leads (24–48 h)", note: "", category: "post", priority: "high", deadline: "", completed: false },
            { id: 113, title: "Envío de propuesta estándar", note: "", category: "post", priority: "high", deadline: "", completed: false },
            { id: 114, title: "Publicación de resultados/fotos", note: "", category: "post", priority: "low", deadline: "", completed: false }
        ]
    }
};
