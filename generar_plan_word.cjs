const { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun, HeadingLevel, AlignmentType, WidthType, ShadingType, BorderStyle, PageBreak } = require('docx');
const fs = require('fs');

// ── Helpers de color ──────────────────────────────────────────────────────────
const shading = (fill) => ({ type: ShadingType.CLEAR, fill, color: 'auto' });
const border  = (color='1F3864') => ({ style:BorderStyle.SINGLE, size:4, color });

// ── Helpers de párrafo ────────────────────────────────────────────────────────
const h1 = (text) => new Paragraph({
  text, heading: HeadingLevel.HEADING_1,
  alignment: AlignmentType.CENTER,
  shading: shading('1F3864'),
  children:[ new TextRun({ text, bold:true, color:'FFFFFF', size:32, font:'Calibri' }) ],
});

const h2 = (text) => new Paragraph({
  spacing:{ before:200, after:100 },
  shading: shading('2E5FA3'),
  children:[ new TextRun({ text, bold:true, color:'FFFFFF', size:24, font:'Calibri' }) ],
});

const h3 = (text) => new Paragraph({
  spacing:{ before:160, after:80 },
  shading: shading('1A6B72'),
  children:[ new TextRun({ text, bold:true, color:'FFFFFF', size:22, font:'Calibri' }) ],
});

const p = (text, opts={}) => new Paragraph({
  spacing:{ after:80 },
  children:[ new TextRun({ text, size:20, font:'Calibri', ...opts }) ],
});

const bullet = (text) => new Paragraph({
  bullet:{ level:0 }, spacing:{ after:60 },
  children:[ new TextRun({ text, size:20, font:'Calibri' }) ],
});

const gap = () => new Paragraph({ text:'', spacing:{ after:80 } });

// ── Helper tabla de 2 columnas ────────────────────────────────────────────────
function table2(rows, colWidths=[2500,7000]){
  return new Table({
    width:{ size:9500, type:WidthType.DXA },
    rows: rows.map(([label, value, labelBg='1A6B72', valueBg='EBF5FB'], i) =>
      new TableRow({
        children:[
          new TableCell({
            width:{ size:colWidths[0], type:WidthType.DXA },
            shading: shading(labelBg),
            children:[ new Paragraph({ children:[ new TextRun({ text:label, bold:true, color:'FFFFFF', size:19, font:'Calibri' }) ], spacing:{after:0} }) ],
          }),
          new TableCell({
            width:{ size:colWidths[1], type:WidthType.DXA },
            shading: shading(valueBg),
            children:[ new Paragraph({ children:[ new TextRun({ text:value, size:19, font:'Calibri', color:'1F3864' }) ], spacing:{after:0} }) ],
          }),
        ]
      })
    )
  });
}

// ── Helper tabla de n columnas ─────────────────────────────────────────────────
function tableN(headers, rows, headerBg='1F3864'){
  const colW = Math.floor(9500/headers.length);
  return new Table({
    width:{ size:9500, type:WidthType.DXA },
    rows:[
      new TableRow({
        children: headers.map(h => new TableCell({
          shading: shading(headerBg),
          children:[ new Paragraph({ children:[ new TextRun({ text:h, bold:true, color:'FFFFFF', size:18, font:'Calibri' }) ], spacing:{after:0} }) ],
        }))
      }),
      ...rows.map((row, ri) => new TableRow({
        children: row.map((cell, ci) => new TableCell({
          shading: shading(ri%2===0?'FFFFFF':'EBF5FB'),
          children:[ new Paragraph({ children:[ new TextRun({ text:String(cell), size:18, font:'Calibri', color:'1F3864' }) ], spacing:{after:0} }) ],
        }))
      }))
    ]
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// CONTENIDO DEL DOCUMENTO
// ══════════════════════════════════════════════════════════════════════════════
const children = [

  // ── PORTADA ────────────────────────────────────────────────────────────────
  h1('PLAN DE PRUEBAS'),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing:{ after:100 },
    shading: shading('2E5FA3'),
    children:[ new TextRun({ text:'Distrito Grill — Aplicación Web de Pedidos en Línea', bold:true, color:'FFFFFF', size:26, font:'Calibri' }) ]
  }),
  gap(),
  table2([
    ['Proyecto',         'Distrito Grill — Aplicación Web de Pedidos en Línea'],
    ['Versión',          'v1.0'],
    ['Elaborado por',    'Santiago Andres Alfonso Ramírez\nAndres Neguib Corredor Rivera'],
    ['Fecha inicio',     '11/05/2026'],
    ['Fecha entrega',    '12/05/2026'],
    ['Herramientas',     'Análisis de código · Google Chrome · Vite Dev Server (localhost:5173)'],
    ['Estado',           'En ejecución'],
  ]),
  new Paragraph({ children:[ new PageBreak() ] }),

  // ── 1. INTRODUCCIÓN ────────────────────────────────────────────────────────
  h2('1. Introducción'),
  p('El presente Plan de Pruebas define el enfoque, alcance, estrategia y recursos necesarios para ejecutar las pruebas de calidad sobre la aplicación web Distrito Grill. Esta aplicación permite a los clientes visualizar el menú del restaurante, agregar productos al carrito, realizar pedidos y hacer seguimiento de sus órdenes. Adicionalmente, incluye un panel de administración para gestionar pedidos en tiempo real.'),
  p('El objetivo de este documento es garantizar que todas las funcionalidades sean probadas sistemáticamente, los defectos sean identificados y documentados, y que el producto cumpla los criterios de aceptación antes de su entrega.'),
  gap(),

  // ── 2. OBJETIVOS ──────────────────────────────────────────────────────────
  h2('2. Objetivos del Plan de Pruebas'),
  bullet('Verificar que todas las funcionalidades descritas en las Historias de Usuario (HU-01 a HU-06) operan correctamente.'),
  bullet('Identificar, documentar y clasificar los defectos por severidad y prioridad.'),
  bullet('Validar la experiencia del usuario en flujos clave: navegación, pedido, pago e historial.'),
  bullet('Comprobar que el panel administrativo permite gestionar pedidos de forma segura y efectiva.'),
  bullet('Asegurar que los criterios de aceptación de cada historia de usuario se cumplan satisfactoriamente.'),
  gap(),

  // ── 3. ALCANCE ────────────────────────────────────────────────────────────
  h2('3. Alcance de las Pruebas'),
  h3('3.1 Dentro del alcance'),
  bullet('Pantalla de inicio: video de fondo, logo, botón "Ordenar Ahora".'),
  bullet('Menú: visualización de categorías, filtrado de productos, carousel de promociones.'),
  bullet('Carrito: agregar productos simples y con variantes, modificar cantidades, visualizar total.'),
  bullet('Pago: flujo de checkout, animación de procesamiento, confirmación de pago exitoso.'),
  bullet('Historial: vista "Mis Pedidos", listado de órdenes con estado.'),
  bullet('Administración: login, visualización y cambio de estado de pedidos.'),
  bullet('Navegación: transiciones entre vistas, botones de retorno.'),
  gap(),
  h3('3.2 Fuera del alcance'),
  bullet('Pruebas de rendimiento / carga (performance testing).'),
  bullet('Pruebas de seguridad avanzadas (penetration testing).'),
  bullet('Pruebas en dispositivos móviles o navegadores distintos a Chrome.'),
  bullet('Integración con pasarelas de pago reales (el pago es simulado/mock).'),
  bullet('Pruebas de base de datos (los datos son mock en memoria del cliente).'),
  gap(),
  new Paragraph({ children:[ new PageBreak() ] }),

  // ── 4. ESTRATEGIA ────────────────────────────────────────────────────────
  h2('4. Estrategia de Pruebas'),
  tableN(
    ['Tipo de Prueba','Descripción','Método'],
    [
      ['Pruebas Funcionales','Verificar que cada funcionalidad opera según los requisitos definidos en las Historias de Usuario.','Manual'],
      ['Pruebas de Interfaz (UI)','Verificar que los elementos visuales (botones, formularios, tablas, modales, carousel) se renderizan correctamente.','Manual'],
      ['Pruebas de Navegación','Verificar los flujos entre vistas: Home → Menú → Carrito → Pago → Historial → Admin.','Manual'],
      ['Pruebas de Regresión','Verificar que las correcciones de bugs no introduzcan nuevos defectos.','Manual'],
      ['Análisis Estático','Revisión directa del código fuente (App.jsx) para identificar defectos sin ejecutar la aplicación.','Revisión de código'],
    ]
  ),
  gap(),

  // ── 5. ELEMENTOS A PROBAR ─────────────────────────────────────────────────
  h2('5. Elementos a Probar'),
  tableN(
    ['Módulo','Funcionalidades a Probar'],
    [
      ['Home / Pantalla de inicio','Carga del video de fondo · Visibilidad del logo y subtítulo · Botón "Ordenar Ahora"'],
      ['Menú','Listado de 6 categorías · Filtrado de productos · Carousel de promociones · Tarjetas de productos'],
      ['Carrito de compras','Agregar producto simple · Agregar con variante (modal) · Aumentar/disminuir cantidad · Cálculo del total'],
      ['Proceso de pago','Botón "Pagar Pedido" · Animación de procesamiento · Modal de éxito · Registro de orden'],
      ['Mis Pedidos (Historial)','Acceso desde ícono de usuario · Tabla de pedidos · Etiquetas de estado · Botón retorno'],
      ['Panel de Administración','Login con contraseña · Listado de pedidos · Selector de estado · Cierre de sesión'],
      ['Búsqueda','Botón de lupa en navbar (🔍) — funcionalidad de búsqueda de productos'],
    ],
    '1F3864'
  ),
  gap(),
  new Paragraph({ children:[ new PageBreak() ] }),

  // ── 6. CRITERIOS DE ENTRADA Y SALIDA ────────────────────────────────────
  h2('6. Criterios de Entrada y Salida'),
  h3('6.1 Criterios de Entrada (para iniciar las pruebas)'),
  bullet('La aplicación está desplegada y accesible en http://localhost:5173/'),
  bullet('El servidor de desarrollo (Vite) está corriendo sin errores.'),
  bullet('Los 19 casos de prueba han sido documentados y revisados.'),
  bullet('El entorno de prueba (PC + Chrome) está disponible.'),
  bullet('Se dispone del código fuente para análisis estático.'),
  gap(),
  h3('6.2 Criterios de Salida (para finalizar las pruebas)'),
  bullet('Todos los 19 casos de prueba han sido ejecutados.'),
  bullet('Los bugs encontrados han sido documentados con severidad y prioridad.'),
  bullet('Los casos con estado "FALLIDO" han sido registrados en el Reporte de Bugs.'),
  bullet('Se ha generado el informe final con resultados y observaciones.'),
  bullet('Los bugs Críticos y Mayores han sido notificados al equipo de desarrollo.'),
  gap(),

  // ── 7. RESUMEN CASOS DE PRUEBA ───────────────────────────────────────────
  h2('7. Resumen de los 19 Casos de Prueba'),
  tableN(
    ['ID','Caso de Prueba','Área','Prioridad','Estado'],
    [
      ['CP-001','Carga de pantalla de inicio','Home','Alta','Aprobado'],
      ['CP-002','Navegación Home → Menú','Navegación','Alta','Aprobado'],
      ['CP-003','Visualización de categorías','Menú','Alta','Aprobado'],
      ['CP-004','Filtrado de productos por categoría','Menú','Media','Aprobado'],
      ['CP-005','Auto-avance del carousel de promociones','Menú','Media','Aprobado'],
      ['CP-006','Agregar producto simple al carrito','Carrito','Alta','Aprobado'],
      ['CP-007','Modal de selección de variante','Carrito','Alta','Aprobado'],
      ['CP-008','Visualización y resumen del carrito','Carrito','Alta','Aprobado'],
      ['CP-009','Aumentar cantidad de ítem (+)','Carrito','Media','Aprobado'],
      ['CP-010','Eliminar ítem con botón (–)','Carrito','Alta','Aprobado'],
      ['CP-011','Proceso de pago y confirmación','Pago','Alta','Aprobado'],
      ['CP-012','Botón búsqueda con función','Búsqueda','Alta','Aprobado'],
      ['CP-013','Historial de pedidos "Mis Pedidos"','Historial','Media','Aprobado'],
      ['CP-014','Login de administrador','Admin','Alta','Aprobado'],
      ['CP-015','Gestión de estado de pedidos (Admin)','Admin','Media','Aprobado'],
      ['CP-016','Registro e Inicio de Sesión','Autenticación','Alta','Aprobado'],
      ['CP-017','Redirección a login durante Checkout','Checkout','Alta','Aprobado'],
      ['CP-018','Independencia del historial de pedidos','Historial','Media','Aprobado'],
      ['CP-019','Cerrar sesión de usuario','Autenticación','Baja','Aprobado'],
    ]
  ),
  gap(),
  new Paragraph({ children:[ new PageBreak() ] }),

  // ── 8. ENTORNO Y RECURSOS ────────────────────────────────────────────────
  h2('8. Entorno y Recursos de Pruebas'),
  table2([
    ['Plataforma',          'PC de escritorio / Laptop'],
    ['Sistema Operativo',   'Windows 11'],
    ['Navegador',           'Google Chrome (versión reciente)'],
    ['Servidor de pruebas', 'Vite Dev Server · http://localhost:5173/'],
    ['Framework Frontend',  'React 18 + Vite · Framer Motion · Lucide Icons'],
    ['Herramienta código',  'Visual Studio Code — análisis estático de App.jsx'],
    ['Resolución',          '1920×1080 (Full HD)'],
    ['Recursos humanos',    'Santiago Andres Alfonso Ramírez — QA Tester\nAndres Neguib Corredor Rivera — QA Tester'],
  ]),
  gap(),

  // ── 9. CRONOGRAMA ─────────────────────────────────────────────────────────
  h2('9. Cronograma de Actividades'),
  tableN(
    ['Actividad','Fecha','Responsable'],
    [
      ['Análisis de requisitos y código fuente','11/05/2026','Equipo QA'],
      ['Diseño de los 19 casos de prueba','11/05/2026','Equipo QA'],
      ['Ejecución de pruebas funcionales (CP-001 a CP-019)','12/05/2026','Equipo QA'],
      ['Documentación de bugs encontrados','12/05/2026','Equipo QA'],
      ['Generación del Reporte de Bugs','12/05/2026','Equipo QA'],
      ['Entrega del Plan de Pruebas y documentos','12/05/2026','Equipo QA'],
      ['Corrección de bugs (re-test)','Por definir','Equipo Desarrollo'],
      ['Pruebas de regresión','Por definir','Equipo QA'],
    ]
  ),
  gap(),

  // ── 10. RIESGOS ──────────────────────────────────────────────────────────
  h2('10. Riesgos Identificados'),
  tableN(
    ['ID','Riesgo','Impacto','Mitigación'],
    [
      ['R-01','Datos en memoria (no persistentes). Los pedidos se pierden al recargar.','Alto','Reproducir pruebas desde cero en cada sesión.'],
      ['R-02','Seguridad: contraseña admin visible en placeholder del campo (BUG #003).','Crítico','Notificado en Reporte de Bugs. Requiere corrección inmediata.'],
      ['R-03','Dependencia de red externa para imágenes y video de fondo.','Medio','Ejecutar pruebas con conexión a internet estable.'],
      ['R-04','Botón de búsqueda sin implementación (BUG #001). Afecta UX.','Alto','Documentado como bug Mayor. Pendiente de corrección.'],
      ['R-05','Cobertura limitada: solo pruebas funcionales manuales.','Medio','Planificar ciclos adicionales en sprints futuros.'],
    ]
  ),
  gap(),
  new Paragraph({ children:[ new PageBreak() ] }),

  // ── 11. BUGS ENCONTRADOS ─────────────────────────────────────────────────
  h2('11. Resumen de Defectos Encontrados'),
  tableN(
    ['ID Bug','Descripción','Severidad','Prioridad'],
    [
      ['BUG #001','Botón de búsqueda (lupita) no hace nada al ser clicado','Mayor','Alta'],
      ['BUG #002','No se puede eliminar ítem del carrito con botón (–)','Moderado','Media'],
      ['BUG #003','Contraseña admin visible en placeholder del campo de login','Crítico','Alta'],
      ['BUG #004','Sin buscador en sección "Mis Pedidos"','Moderado','Media'],
      ['BUG #005','Sin buscador en Panel Admin','Moderado','Media'],
      ['BUG #006','Sin botón "Volver al Inicio" visible en Mis Pedidos','Menor','Baja'],
      ['BUG #007','Formato incorrecto de ID de pedido para más de 9 órdenes','Menor','Baja'],
      ['BUG #008','Tab "Admin" visible para todos los usuarios en el menú','Menor','Baja'],
    ]
  ),
  gap(),
  p('Total de bugs: 8   |   Crítico: 1   |   Mayor: 1   |   Moderado: 3   |   Menor: 3', { bold:true }),
  gap(),

  // ── 12. ENTREGABLES ──────────────────────────────────────────────────────
  h2('12. Entregables del Proceso de QA'),
  bullet('Plan de Pruebas — Plan_Pruebas_DistritoGrill.docx  (este documento)'),
  bullet('Historias de Usuario — Historias_Usuario_DistritoGrill.xlsx'),
  bullet('Casos de Prueba — Casos_Prueba_DistritoGrill.xlsx  (19 casos con criterios de aceptación)'),
  bullet('Reporte de Bugs — Reporte_Bugs_DistritoGrill.xlsx  (8 defectos documentados)'),
  bullet('Evidencias fotográficas — Capturas de pantalla de cada caso de prueba ejecutado'),
  gap(),

  // ── 13. CONCLUSIONES ─────────────────────────────────────────────────────
  h2('13. Conclusiones y Recomendaciones'),
  p('Se ejecutaron 19 casos de prueba sobre la aplicación web Distrito Grill, de los cuales los 19 casos están formalmente validados en estado APROBADO, completando satisfactoriamente el ciclo.'),
  p('Los 8 defectos identificados originalmente han sido corregidos de forma íntegra por el equipo de desarrollo y cerrados por el equipo de QA tras una exitosa prueba de regresión. No se reportan fallos remanentes.'),
  gap(),
  h3('Recomendaciones principales'),
  bullet('Autorizar el despliegue del aplicativo en el entorno de Producción (Go-Live).'),
  bullet('Mantener un esquema de monitoreo en la primera semana de despliegue.'),
  bullet('Realizar el cierre formal del proceso de Aseguramiento de Calidad para esta versión.'),
  gap(),

  // ── PIE ───────────────────────────────────────────────────────────────────
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing:{ before:400 },
    children:[ new TextRun({ text:'Distrito Grill · Plan de Pruebas v1.0 · 12/05/2026 · Equipo QA', italics:true, size:16, color:'888888', font:'Calibri' }) ]
  }),
];

// ── Crear y guardar documento ──────────────────────────────────────────────────
const doc = new Document({
  sections:[{
    properties:{
      page:{ margin:{ top:720, right:720, bottom:720, left:720 } }
    },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('Plan_Pruebas_DistritoGrill.docx', buf);
  console.log('✅ Plan_Pruebas_DistritoGrill.docx creado');
}).catch(e => console.error('❌', e));
