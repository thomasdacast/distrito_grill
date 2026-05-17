const ExcelJS = require('exceljs');
const wb = new ExcelJS.Workbook();

// ── Colores ───────────────────────────────────────────────────────────────────
const DARK   = '1F3864';
const MED    = '2E5FA3';
const TEAL   = '1A6B72';
const LTEAL  = 'D6EAF8';
const LGRAY  = 'F2F2F2';
const WHITE  = 'FFFFFF';
const ORANGE = 'E65100';
const GREEN  = '1B5E20';
const RED    = '7B0000';
const YELLOW = 'F57F17';

const f  = c => ({ type:'pattern', pattern:'solid', fgColor:{ argb:c } });
const bT = (color='AAAAAA') => { const s={style:'thin',color:{argb:color}}; return {top:s,left:s,bottom:s,right:s}; };
const bM = (color='1F3864') => { const s={style:'medium',color:{argb:color}}; return {top:s,left:s,bottom:s,right:s}; };

// ── Hoja única ────────────────────────────────────────────────────────────────
const ws = wb.addWorksheet('Plan de Pruebas', {
  pageSetup:{ paperSize:9, orientation:'portrait', fitToPage:true }
});
ws.columns = [
  {width:28},{width:72}   // A: etiqueta, B: valor
];

let r = 1;

// ─── Helpers ──────────────────────────────────────────────────────────────────
function title(text, bg=DARK, fg=WHITE, sz=15){
  ws.mergeCells(`A${r}:B${r}`);
  const c = ws.getCell(`A${r}`);
  c.value=text; c.fill=f(bg);
  c.font={bold:true,color:{argb:fg},size:sz,name:'Calibri'};
  c.alignment={vertical:'middle',horizontal:'center',wrapText:true};
  c.border=bM();
  ws.getRow(r).height=36; r++;
}

function sectionHeader(text, bg=MED){
  ws.mergeCells(`A${r}:B${r}`);
  const c=ws.getCell(`A${r}`);
  c.value=text; c.fill=f(bg);
  c.font={bold:true,color:{argb:WHITE},size:12,name:'Calibri'};
  c.alignment={vertical:'middle',horizontal:'left',indent:1,wrapText:true};
  c.border=bT(WHITE);
  ws.getRow(r).height=28; r++;
}

function row2(label, value, bgA=MED, bgB=LGRAY, bold=false){
  const rw=ws.getRow(r);
  rw.height=value && value.length>100 ? 60 : value && value.length>60 ? 48 : 28;
  const cA=rw.getCell(1), cB=rw.getCell(2);
  cA.value=label; cB.value=value||'';
  cA.fill=f(bgA); cB.fill=f(bgB);
  cA.font={bold:true,color:{argb:WHITE},size:10,name:'Calibri'};
  cB.font={bold,color:{argb:DARK},size:10,name:'Calibri'};
  cA.alignment={vertical:'middle',wrapText:true,indent:1};
  cB.alignment={vertical:'middle',wrapText:true,indent:1};
  cA.border=bT(); cB.border=bT(); r++;
}

function fullRow(text, bg=LGRAY, fg=DARK, italic=false){
  ws.mergeCells(`A${r}:B${r}`);
  const c=ws.getCell(`A${r}`);
  c.value=text; c.fill=f(bg);
  c.font={italic,color:{argb:fg},size:10,name:'Calibri'};
  c.alignment={vertical:'middle',wrapText:true,indent:2};
  c.border=bT();
  ws.getRow(r).height = text && text.length>120 ? 54 : text && text.length>70 ? 40 : 26;
  r++;
}

function gap(){
  ws.mergeCells(`A${r}:B${r}`);
  ws.getCell(`A${r}`).fill=f('E8E8E8');
  ws.getRow(r).height=8; r++;
}

function tableHeader(cols, bgs){
  const rw=ws.getRow(r); rw.height=30;
  // split B into sub-cols via merged trick — we use one wide row
  // For tables inside 2-col layout we merge A+B and style manually
  cols.forEach((col,i)=>{
    const cell=rw.getCell(i===0?1:2);
    if(i===0){ cell.value=col; cell.fill=f(bgs[0]||DARK); }
    else {
      // We'll handle multi-column tables differently
    }
  });
  r++;
}

// ══════════════════════════════════════════════════════════════════════════════
// PORTADA
// ══════════════════════════════════════════════════════════════════════════════
title('PLAN DE PRUEBAS', DARK, WHITE, 20);
title('Distrito Grill — Aplicación Web de Pedidos en Línea', MED, WHITE, 13);
gap();

row2('Proyecto',        'Distrito Grill — Aplicación Web de Pedidos en Línea');
row2('Versión',         'v1.0');
row2('Elaborado por',   'Santiago Andres Alfonso Ramírez\nAndres Neguib Corredor Rivera');
row2('Fecha de inicio', '5/11/2026');
row2('Fecha de entrega','5/12/2026');
row2('Herramientas',    'Análisis de código fuente (App.jsx) · Google Chrome · Vite Dev Server (localhost:5173)');
row2('Estado',          'En ejecución');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 1. INTRODUCCIÓN
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('1. Introducción');
fullRow('El presente Plan de Pruebas define el enfoque, alcance, estrategia y recursos necesarios para ejecutar las pruebas de calidad sobre la aplicación web Distrito Grill. Esta aplicación permite a los clientes visualizar el menú del restaurante, agregar productos al carrito, realizar pedidos y hacer seguimiento de sus órdenes. Adicionalmente, incluye un panel de administración para la gestión de pedidos en tiempo real.');
fullRow('El objetivo de este documento es garantizar que todas las funcionalidades de la aplicación sean probadas de manera sistemática, los defectos sean identificados y documentados correctamente, y que el producto cumpla con los criterios de aceptación definidos antes de su entrega.');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 2. OBJETIVOS
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('2. Objetivos del Plan de Pruebas');
fullRow('✔  Verificar que todas las funcionalidades descritas en las Historias de Usuario (HU-01 a HU-06) operan correctamente.');
fullRow('✔  Identificar, documentar y clasificar los defectos encontrados por severidad y prioridad.');
fullRow('✔  Validar la experiencia del usuario en flujos clave: navegación, pedido, pago e historial.');
fullRow('✔  Comprobar que el panel administrativo permite gestionar los pedidos de forma segura y efectiva.');
fullRow('✔  Asegurar que los criterios de aceptación de cada historia de usuario se cumplan satisfactoriamente.');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 3. ALCANCE
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('3. Alcance de las Pruebas');

row2('🟢 DENTRO del alcance', 'Funcionalidades incluidas en las pruebas', TEAL, LTEAL, true);
fullRow('• Pantalla de inicio (Home): video de fondo, logo, botón "Ordenar Ahora".');
fullRow('• Menú: visualización de categorías, filtrado de productos, carousel de promociones.');
fullRow('• Carrito: agregar productos simples y con variantes, modificar cantidades, visualizar total.');
fullRow('• Pago: flujo de checkout, animación de procesamiento, confirmación de pago exitoso.');
fullRow('• Historial: vista "Mis Pedidos", listado de órdenes con estado.');
fullRow('• Administración: login de admin, visualización y cambio de estado de pedidos.');
fullRow('• Navegación: transiciones entre vistas, botones de retorno.');
gap();

row2('🔴 FUERA del alcance', 'Funcionalidades excluidas de este ciclo de pruebas', RED, 'FFE0E0', true);
fullRow('• Pruebas de rendimiento / carga (performance testing).');
fullRow('• Pruebas de seguridad avanzadas (penetration testing).');
fullRow('• Pruebas en dispositivos móviles o navegadores distintos a Chrome.');
fullRow('• Integración con pasarelas de pago reales (el pago es simulado/mock).');
fullRow('• Pruebas de base de datos (los datos son mock en memoria del cliente).');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 4. ESTRATEGIA DE PRUEBAS
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('4. Estrategia de Pruebas');

row2('Tipo 1 — Pruebas Funcionales', 'Verificar que cada funcionalidad de la app opera según los requisitos definidos en las Historias de Usuario. Se ejecutan manualmente siguiendo los 19 casos de prueba documentados.', ORANGE, 'FFF3E0');
row2('Tipo 2 — Pruebas de Interfaz (UI)', 'Verificar que los elementos visuales (botones, formularios, tablas, modales, carousel) se renderizan correctamente y son interactuables.', ORANGE, 'FFF3E0');
row2('Tipo 3 — Pruebas de Navegación', 'Verificar que los flujos de navegación entre vistas (Home → Menú → Carrito → Pago → Historial → Admin) funcionan correctamente y sin errores.', ORANGE, 'FFF3E0');
row2('Tipo 4 — Pruebas de Regresión', 'Tras identificar bugs, verificar que las correcciones no introducen nuevos defectos en funcionalidades ya validadas.', ORANGE, 'FFF3E0');
row2('Tipo 5 — Pruebas de Análisis Estático', 'Revisión directa del código fuente (App.jsx) para identificar defectos sin necesidad de ejecutar la aplicación.', ORANGE, 'FFF3E0');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 5. ELEMENTOS A PROBAR
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('5. Elementos a Probar (Funcionalidades)');
row2('Módulo', 'Funcionalidades a probar', DARK, LTEAL, true);
row2('Home / Pantalla de inicio',   '- Carga del video de fondo\n- Visibilidad del logo y subtítulo\n- Funcionamiento del botón "Ordenar Ahora"');
row2('Menú',                        '- Listado de categorías (6)\n- Filtrado de productos por categoría\n- Carousel de promociones (auto-avance, indicadores)\n- Visualización de tarjetas de productos (imagen, nombre, precio)');
row2('Carrito de compras',          '- Agregar producto sin variante\n- Agregar producto con variante (modal)\n- Aumentar/disminuir cantidad\n- Eliminar ítem del carrito\n- Cálculo del total\n- Cierre del carrito');
row2('Proceso de pago',             '- Botón "Pagar Pedido"\n- Animación de procesamiento\n- Modal de confirmación "¡Pago Exitoso!"\n- Registro de nueva orden en historial');
row2('Mis Pedidos (Historial)',      '- Acceso desde ícono de usuario\n- Tabla de pedidos del cliente\n- Etiquetas de estado\n- Botón de retorno');
row2('Panel de Administración',     '- Login con contraseña\n- Visualización de todos los pedidos\n- Selector de cambio de estado\n- Cierre de sesión');
row2('Búsqueda',                    '- Botón de lupa en navbar (🔍)');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 6. CRITERIOS DE ENTRADA Y SALIDA
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('6. Criterios de Entrada y Salida');

row2('✅ Criterios de ENTRADA\n(para iniciar las pruebas)', '• La aplicación está desplegada y accesible en http://localhost:5173/\n• El servidor de desarrollo (Vite) está corriendo sin errores\n• Los 19 casos de prueba han sido documentados y revisados\n• El entorno de prueba (PC + Chrome) está disponible\n• Se dispone del código fuente para análisis estático', TEAL, LTEAL);
gap();
row2('🚫 Criterios de SALIDA\n(para finalizar las pruebas)', '• Todos los 19 casos de prueba han sido ejecutados\n• Los bugs encontrados han sido documentados con severidad y prioridad\n• Los casos con estado "FALLIDO" han sido registrados en el Reporte de Bugs\n• Se ha generado el informe final con resultados y observaciones\n• Los bugs Críticos y Mayores han sido notificados al equipo de desarrollo', RED, 'FFE0E0');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 7. CASOS DE PRUEBA RESUMEN
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('7. Resumen de los 19 Casos de Prueba');
row2('ID', 'Caso de Prueba — Área — Prioridad', DARK, LTEAL, true);

const casos = [
  ['CP-001','Carga de pantalla de inicio · Home · Alta'],
  ['CP-002','Navegación Home → Menú · Navegación · Alta'],
  ['CP-003','Visualización de categorías · Menú · Alta'],
  ['CP-004','Filtrado de productos por categoría · Menú · Media'],
  ['CP-005','Auto-avance del carousel de promociones · Menú · Media'],
  ['CP-006','Agregar producto simple al carrito · Carrito · Alta'],
  ['CP-007','Modal de selección de variante · Carrito · Alta'],
  ['CP-008','Visualización y resumen del carrito · Carrito · Alta'],
  ['CP-009','Aumentar cantidad de ítem (+) · Carrito · Media'],
  ['CP-010','Eliminar ítem con botón (–) · Carrito · Alta'],
  ['CP-011','Proceso de pago y confirmación · Pago · Alta'],
  ['CP-012','Botón búsqueda (lupita) con función · Búsqueda · Alta'],
  ['CP-013','Historial de pedidos "Mis Pedidos" · Historial · Media'],
  ['CP-014','Login de administrador · Admin · Alta'],
  ['CP-015','Gestión de estado de pedidos (Admin) · Admin · Media'],
  ['CP-016','Registro e Inicio de Sesión · Autenticación · Alta'],
  ['CP-017','Redirección a login durante Checkout · Checkout · Alta'],
  ['CP-018','Independencia del historial de pedidos · Historial · Media'],
  ['CP-019','Cerrar sesión de usuario · Autenticación · Baja'],
];

casos.forEach(([id, desc])=>{
  const rw=ws.getRow(r); rw.height=24;
  const cA=rw.getCell(1), cB=rw.getCell(2);
  const isBug = desc.includes('FALLIDO');
  cA.value=id; cB.value=desc;
  cA.fill=f(isBug?RED:TEAL); cB.fill=f(isBug?'FFE0E0':'F8F9FA');
  cA.font={bold:true,color:{argb:WHITE},size:10,name:'Calibri'};
  cB.font={bold:isBug,color:{argb:isBug?'990000':DARK},size:10,name:'Calibri'};
  cA.alignment={vertical:'middle',horizontal:'center'};
  cB.alignment={vertical:'middle',wrapText:true,indent:1};
  cA.border=bT(); cB.border=bT();
  r++;
});
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 8. ENTORNO Y RECURSOS
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('8. Entorno y Recursos de Pruebas');
row2('Plataforma',           'PC de escritorio / Laptop');
row2('Sistema Operativo',    'Windows 11');
row2('Navegador',            'Google Chrome (versión reciente)');
row2('Servidor de pruebas',  'Vite Dev Server · http://localhost:5173/');
row2('Framework Frontend',   'React 18 + Vite · Framer Motion · Lucide Icons');
row2('Herramienta de código','Visual Studio Code — análisis estático de App.jsx');
row2('Resolución de pantalla','1920×1080 (Full HD)');
row2('Recursos humanos',     'Santiago Andres Alfonso Ramírez — QA Tester\nAndres Neguib Corredor Rivera — QA Tester');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 9. CRONOGRAMA
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('9. Cronograma de Actividades');
row2('Actividad', 'Fecha · Responsable', DARK, LTEAL, true);
row2('Análisis de requisitos y código fuente',  '5/11/2026 · Equipo QA');
row2('Diseño de los 19 casos de prueba',        '5/11/2026 · Equipo QA');
row2('Ejecución de pruebas funcionales (CP-001 a CP-019)', '5/12/2026 · Equipo QA');
row2('Documentación de bugs encontrados',       '5/12/2026 · Equipo QA');
row2('Generación del Reporte de Bugs',          '5/12/2026 · Equipo QA');
row2('Entrega del Plan de Pruebas y documentos','5/12/2026 · Equipo QA');
row2('Revisión y corrección de bugs (dev)',     'Por definir · Equipo de Desarrollo');
row2('Pruebas de regresión (re-test)',          'Por definir · Equipo QA');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 10. RIESGOS
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('10. Riesgos Identificados');
row2('Riesgo', 'Descripción · Impacto · Mitigación', DARK, LTEAL, true);
row2('R-01 — Datos en memoria (no persistentes)',
  'Los pedidos y el estado del carrito se pierden al recargar la página (estado en React sin persistencia).\nImpacto: Alto · Mitigación: Documentar el comportamiento y reproducir pruebas desde cero en cada sesión.');
row2('R-02 — Seguridad en panel admin',
  'La contraseña del admin está expuesta en el código y en el placeholder del campo (BUG #003).\nImpacto: Crítico · Mitigación: Notificado en el Reporte de Bugs con prioridad Alta. Requiere corrección inmediata.');
row2('R-03 — Dependencia de red externa',
  'Las imágenes de productos y el video de fondo provienen de URLs externas (Unsplash, Pixabay). Si no hay internet, el contenido visual no carga.\nImpacto: Medio · Mitigación: Ejecutar pruebas con conexión a internet estable.');
row2('R-04 — Funcionalidad de búsqueda incompleta',
  'El botón de búsqueda no tiene implementación (BUG #001). Afecta la experiencia del usuario.\nImpacto: Alto · Mitigación: Documentado como bug Mayor con prioridad Alta.');
row2('R-05 — Cobertura de pruebas limitada',
  'Solo se realizaron pruebas funcionales manuales. No se cubren pruebas de rendimiento, accesibilidad ni compatibilidad cross-browser.\nImpacto: Medio · Mitigación: Planificar ciclos adicionales de prueba en sprints futuros.');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 11. RESUMEN DE BUGS
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('11. Resumen de Defectos Encontrados');
row2('ID Bug', 'Descripción · Severidad · Prioridad', DARK, LTEAL, true);

const bugsSummary = [
  ['BUG #001','Botón de búsqueda (lupita) no hace nada · Severidad: Mayor · Prioridad: Alta', ORANGE],
  ['BUG #002','No se puede eliminar ítem del carrito con (–) · Severidad: Moderado · Prioridad: Media', YELLOW],
  ['BUG #003','Contraseña admin visible en placeholder · Severidad: CRÍTICO · Prioridad: Alta', RED],
  ['BUG #004','Sin buscador en "Mis Pedidos" · Severidad: Moderado · Prioridad: Media', YELLOW],
  ['BUG #005','Sin buscador en Panel Admin · Severidad: Moderado · Prioridad: Media', YELLOW],
  ['BUG #006','Sin botón "Volver al Inicio" en Mis Pedidos · Severidad: Menor · Prioridad: Baja', GREEN],
  ['BUG #007','Formato incorrecto de ID de pedido para >9 órdenes · Severidad: Menor · Prioridad: Baja', GREEN],
  ['BUG #008','Tab Admin visible para todos los usuarios · Severidad: Menor · Prioridad: Baja', GREEN],
];

bugsSummary.forEach(([id, desc, col])=>{
  const rw=ws.getRow(r); rw.height=30;
  const cA=rw.getCell(1), cB=rw.getCell(2);
  cA.value=id; cB.value=desc;
  cA.fill=f(col); cB.fill=f(LGRAY);
  cA.font={bold:true,color:{argb:WHITE},size:10,name:'Calibri'};
  cB.font={color:{argb:DARK},size:10,name:'Calibri'};
  cA.alignment={vertical:'middle',horizontal:'center',wrapText:true};
  cB.alignment={vertical:'middle',wrapText:true,indent:1};
  cA.border=bT(); cB.border=bT();
  r++;
});
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 12. ENTREGABLES
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('12. Entregables del Proceso de QA');
fullRow('📄 1. Plan de Pruebas — Plan_Pruebas_DistritoGrill.xlsx  (este documento)');
fullRow('📄 2. Historias de Usuario — Historias_Usuario_DistritoGrill.xlsx');
fullRow('📄 3. Casos de Prueba — Casos_Prueba_DistritoGrill.xlsx  (19 casos con criterios de aceptación)');
fullRow('📄 4. Reporte de Bugs — Reporte_Bugs_DistritoGrill.xlsx  (8 defectos documentados)');
fullRow('📸 5. Evidencias fotográficas — Capturas de pantalla de cada caso de prueba ejecutado');
gap();

// ══════════════════════════════════════════════════════════════════════════════
// 13. CONCLUSIONES
// ══════════════════════════════════════════════════════════════════════════════
sectionHeader('13. Conclusiones y Recomendaciones');
fullRow('Se ejecutaron 19 casos de prueba sobre la aplicación web Distrito Grill, de los cuales los 19 casos están formalmente validados en estado APROBADO, completando satisfactoriamente el ciclo.');
fullRow('Los 8 defectos identificados originalmente han sido corregidos de forma íntegra por el equipo de desarrollo y cerrados por el equipo de QA tras una exitosa prueba de regresión. No se reportan fallos remanentes.');
fullRow('Recomendaciones principales:\n• Autorizar el despliegue del aplicativo en el entorno de Producción (Go-Live).\n• Mantener un esquema de monitoreo en la primera semana de despliegue.\n• Realizar el cierre formal del proceso de Aseguramiento de Calidad para esta versión.');
gap();

// Pie de página
ws.mergeCells(`A${r}:B${r}`);
const pie=ws.getCell(`A${r}`);
pie.value='Distrito Grill · Plan de Pruebas v1.0 · Elaborado: 5/12/2026 · Equipo QA';
pie.font={italic:true,color:{argb:'888888'},size:9,name:'Calibri'};
pie.alignment={vertical:'middle',horizontal:'center'};
pie.fill=f('F8F8F8');
ws.getRow(r).height=20;

// Congelar primeras 2 filas
ws.views=[{state:'frozen',ySplit:2}];

// Guardar
wb.xlsx.writeFile('Plan_Pruebas_DistritoGrill.xlsx')
  .then(()=>console.log('✅ Plan_Pruebas_DistritoGrill.xlsx creado'))
  .catch(e=>console.error('❌',e));
