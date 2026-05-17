const ExcelJS = require('exceljs');

const workbook = new ExcelJS.Workbook();

// ─── Colores ──────────────────────────────────────────────────────────────────
const DARK_NAVY  = '1F3864';
const MED_BLUE   = '2E5FA3';
const LIGHT_BLUE = 'D6E4F7';
const WHITE      = 'FFFFFF';
const GRAY_SEP   = 'E8E8E8';
const RED_CRIT   = 'FF0000';
const ORANGE_MAJ = 'FF6600';
const YELLOW_MOD = 'FFB300';
const GREEN_MIN  = '4CAF50';

function fill(argb) { return { type: 'pattern', pattern: 'solid', fgColor: { argb } }; }

function border(color = 'BDD7EE') {
  const s = { style: 'thin', color: { argb: color } };
  return { top: s, left: s, bottom: s, right: s };
}

function sevColor(sev) {
  if (sev.includes('Crítico'))  return RED_CRIT;
  if (sev.includes('Mayor'))    return ORANGE_MAJ;
  if (sev.includes('Moderado')) return YELLOW_MOD;
  return GREEN_MIN;
}

// ─── Datos de los 8 bugs ──────────────────────────────────────────────────────
const bugs = [
  {
    num: '#001',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'El botón de la lupa (Search) en la barra de navegación no hace nada al ser clicado',
    url: 'http://localhost:5173/',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Ingresar al menú.\n2. Hacer clic en el ícono de la lupa (🔍) en la esquina superior derecha de la barra de navegación.',
    esperado: 'Debe abrirse una barra de búsqueda o campo de texto para filtrar productos por nombre o categoría.',
    actual: 'No ocurre nada. El botón no tiene ninguna función asignada (onClick ausente en el código — línea 178 de App.jsx).',
    severidad: 'Mayor',
    prioridad: 'Alta',
    obs: 'El botón existe visualmente en la UI pero en el código no tiene handler de evento. Es el bug principal reportado por el usuario.'
  },
  {
    num: '#002',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'Al reducir la cantidad de un ítem a 0 con el botón (–), el ítem no se elimina del carrito',
    url: 'http://localhost:5173/',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Agregar un producto al carrito.\n2. Abrir el carrito (ícono 🛒).\n3. Hacer clic en el botón (–) cuando la cantidad del ítem ya es 1.',
    esperado: 'El ítem debe eliminarse del carrito al llegar a cantidad 0. También debería existir un botón "X" para remover ítems directamente.',
    actual: 'El botón (–) no hace nada cuando la cantidad ya es 1. La función updateQty retorna el mismo ítem sin cambios. No existe botón eliminar (X) por ítem.',
    severidad: 'Moderado',
    prioridad: 'Media',
    obs: 'Error en línea 111 de App.jsx: cuando newQty es 0, retorna el item sin modificar en lugar de filtrarlo del arreglo.'
  },
  {
    num: '#003',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'La contraseña de administrador está expuesta visualmente en el campo de contraseña del login admin',
    url: 'http://localhost:5173/ (vista Admin Login)',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Ir al Menú.\n2. Hacer clic en "Admin" (ícono de candado 🔒) en la barra de categorías.\n3. Observar el campo de contraseña en el formulario de login.',
    esperado: 'El campo de contraseña no debe revelar la contraseña. Solo debe decir "Ingresa tu contraseña" o similar.',
    actual: 'El placeholder del campo muestra "Contraseña (admin123)", revelando la contraseña a cualquier visitante del sitio.',
    severidad: 'Crítico',
    prioridad: 'Alta',
    obs: 'Error de seguridad crítico en línea 464 de App.jsx. Cualquier usuario puede ver y usar la contraseña para acceder al panel administrativo.'
  },
  {
    num: '#004',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'La sección "Mis Pedidos" no tiene campo de búsqueda ni filtros para buscar pedidos específicos',
    url: 'http://localhost:5173/ (vista Mis Pedidos)',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Hacer clic en el ícono de usuario (👤) en la barra de navegación.\n2. Revisar la página "Mis Pedidos (Historial)".\n3. Intentar buscar un pedido específico.',
    esperado: 'Debe existir un campo de búsqueda para encontrar pedidos por ID, fecha o nombre de producto.',
    actual: 'No existe ningún buscador ni filtro. La tabla muestra todos los pedidos sin opción de filtrar.',
    severidad: 'Moderado',
    prioridad: 'Media',
    obs: 'La vista de historial (líneas 387-442 de App.jsx) no implementa estado de búsqueda ni filtro en la tabla de pedidos del cliente.'
  },
  {
    num: '#005',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'El Panel de Administrador no tiene búsqueda ni filtros para gestionar pedidos',
    url: 'http://localhost:5173/ (vista Admin Dashboard)',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Ingresar al Admin (Menú → Admin → contraseña: admin123).\n2. Revisar la sección "Gestión de Pedidos".\n3. Intentar buscar un pedido específico.',
    esperado: 'El administrador debe poder buscar/filtrar pedidos por ID, cliente, estado o fecha.',
    actual: 'No existe ningún campo de búsqueda ni filtros. La tabla lista todos los pedidos sin posibilidad de filtrar.',
    severidad: 'Moderado',
    prioridad: 'Media',
    obs: 'El Admin Dashboard (líneas 476-548 de App.jsx) tampoco tiene búsqueda. Afecta la gestión cuando hay muchos pedidos registrados.'
  },
  {
    num: '#006',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'No existe un botón visible para volver a la página de inicio desde "Mis Pedidos"',
    url: 'http://localhost:5173/ (vista Mis Pedidos)',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Ingresar a "Mis Pedidos" (ícono de persona 👤).\n2. Intentar navegar de regreso a la pantalla de inicio (Home).\n3. Observar que la flecha (←) solo regresa al Menú.',
    esperado: 'Debe existir un botón visible "Volver al Inicio" o una barra de navegación que permita regresar fácilmente a la página principal.',
    actual: 'La flecha (←) regresa al Menú, no al Inicio. El logo "DISTRITO GRILL" es clicable pero no está etiquetado como "Home". No hay botón de Inicio explícito.',
    severidad: 'Menor',
    prioridad: 'Baja',
    obs: 'Problema de navegación y experiencia de usuario. Se recomienda agregar un botón visible "Volver al Inicio" o adaptar la barra de navegación para incluir acceso al Home.'
  },
  {
    num: '#007',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'El formato del ID de pedido se rompe cuando hay más de 9 órdenes registradas',
    url: 'http://localhost:5173/',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Realizar pedidos hasta generar el décimo pedido (ID #10 en adelante).\n2. Completar el pago.\n3. Revisar el ID generado en "Mis Pedidos" o en el Panel Admin.',
    esperado: 'El ID debería seguir el formato ORD-010, ORD-011, ORD-012, etc.',
    actual: 'El código genera ORD-0010, ORD-0011 (doble cero) porque usa el template literal `ORD-00${orders.length + 1}` sin condicional de escala.',
    severidad: 'Menor',
    prioridad: 'Baja',
    obs: 'Error cosmético en línea 127 de App.jsx. El formato actual no escala correctamente. Se recomienda usar padding dinámico (String.padStart) o un contador más robusto.'
  },
  {
    num: '#008',
    reportante: 'Santiago Andres Alfonso Ramírez',
    asignado: 'Por asignar',
    registro: '5/11/2026',
    entrega: '5/12/2026',
    resumen: 'El tab "Admin" con acceso al panel administrativo está visible para todos los usuarios del menú',
    url: 'http://localhost:5173/ (vista Menú)',
    plataforma: 'PC',
    so: 'Windows 11',
    navegador: 'Google Chrome',
    pasos: '1. Ir al Menú presionando "Ordenar Ahora" desde la pantalla de inicio.\n2. Observar la barra de categorías en la parte inferior del navbar.\n3. Ver el tab "Admin" con ícono de candado al lado de las categorías.',
    esperado: 'El acceso al panel de administrador no debería ser visible ni fácilmente encontrable por usuarios normales.',
    actual: 'El tab "Admin" está visible al lado de las categorías del menú para cualquier visitante, sin ningún mecanismo de ocultamiento.',
    severidad: 'Menor',
    prioridad: 'Baja',
    obs: 'Combinado con el Bug #003 (contraseña visible en placeholder), esto hace que el panel admin sea completamente inseguro. Se recomienda ocultar este botón o hacerlo accesible solo por URL directa.'
  }
];

// ─── Crear hoja ────────────────────────────────────────────────────────────────
const ws = workbook.addWorksheet('Reporte de Bugs', {
  pageSetup: { paperSize: 9, orientation: 'landscape', fitToPage: true }
});

ws.columns = [
  { width: 20 },   // A - Categoría
  { width: 28 },   // B - Etiqueta
  { width: 90 },   // C - Valor
];

// ─── Helpers de escritura ─────────────────────────────────────────────────────
let row = 1;

function addTitleRow(text, bgColor = DARK_NAVY, fontSize = 16) {
  ws.mergeCells(`A${row}:C${row}`);
  const cell = ws.getCell(`A${row}`);
  cell.value = text;
  cell.font = { bold: true, color: { argb: WHITE }, size: fontSize, name: 'Calibri' };
  cell.fill = fill(bgColor);
  cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  cell.border = border('FFFFFF');
  ws.getRow(row).height = fontSize > 13 ? 36 : 24;
  row++;
}

function addHeaderRow() {
  const headers = ['Categoría', 'Etiqueta', 'Valor'];
  const hRow = ws.getRow(row);
  hRow.height = 28;
  headers.forEach((h, i) => {
    const cell = hRow.getCell(i + 1);
    cell.value = h;
    cell.font = { bold: true, color: { argb: WHITE }, size: 11, name: 'Calibri' };
    cell.fill = fill(DARK_NAVY);
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
    cell.border = border();
  });
  row++;
}

function addDataRow(cat, label, value, bg = WHITE, catBg = null, isFirst = false) {
  const r = ws.getRow(row);
  r.height = 40;

  const cA = r.getCell(1);
  const cB = r.getCell(2);
  const cC = r.getCell(3);

  cA.value = isFirst ? cat : '';
  cB.value = label;
  cC.value = value;

  [cA, cB, cC].forEach(c => {
    c.fill = fill(catBg || bg);
    c.border = border();
    c.alignment = { vertical: 'middle', wrapText: true };
  });

  cA.font = { bold: true, color: { argb: WHITE }, size: 10, name: 'Calibri' };
  cA.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  cB.font = { bold: true, color: { argb: DARK_NAVY }, size: 10, name: 'Calibri' };
  cB.fill = fill(LIGHT_BLUE);
  cC.font = { color: { argb: DARK_NAVY }, size: 10, name: 'Calibri' };
  cC.fill = fill(bg);

  row++;
  return row - 1; // returns row number where cat was added
}

function addCategoryBlock(cat, fields, bg, catBg) {
  const startRow = row;
  fields.forEach(([label, value], idx) => {
    addDataRow(cat, label, value, bg, catBg, idx === 0);
  });
  const endRow = row - 1;
  // Merge category cell
  if (endRow > startRow) {
    ws.mergeCells(`A${startRow}:A${endRow}`);
  }
  const catCell = ws.getCell(`A${startRow}`);
  catCell.value = cat;
  catCell.font = { bold: true, color: { argb: WHITE }, size: 10, name: 'Calibri' };
  catCell.fill = fill(catBg);
  catCell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  catCell.border = border();
}

function addSeparator() {
  ws.mergeCells(`A${row}:C${row}`);
  ws.getCell(`A${row}`).fill = fill(GRAY_SEP);
  ws.getCell(`A${row}`).border = border('CCCCCC');
  ws.getRow(row).height = 10;
  row++;
}

// ─── Título global ────────────────────────────────────────────────────────────
addTitleRow('Reporte de Bugs — Distrito Grill', DARK_NAVY, 16);

ws.mergeCells(`A${row}:C${row}`);
const authorCell = ws.getCell(`A${row}`);
authorCell.value = 'Elaborado por: Santiago Andres Alfonso Ramírez, Andres Neguib Corredor Rivera';
authorCell.font = { bold: true, color: { argb: WHITE }, size: 11, name: 'Calibri' };
authorCell.fill = fill(MED_BLUE);
authorCell.alignment = { vertical: 'middle', horizontal: 'left' };
authorCell.border = border();
ws.getRow(row).height = 22;
row++;

addSeparator();

// ─── Resumen general ──────────────────────────────────────────────────────────
addTitleRow('📊  Resumen de Bugs Encontrados', MED_BLUE, 12);
addHeaderRow();

const resumenData = [
  ['#001', 'Botón de búsqueda (lupita) no funciona', 'Mayor', 'Alta'],
  ['#002', 'No se puede eliminar ítem del carrito', 'Moderado', 'Media'],
  ['#003', 'Contraseña de admin visible en placeholder', 'Crítico', 'Alta'],
  ['#004', 'Sin buscador en "Mis Pedidos"', 'Moderado', 'Media'],
  ['#005', 'Sin buscador en Panel Admin', 'Moderado', 'Media'],
  ['#006', 'Sin botón "Volver al Inicio" en Mis Pedidos', 'Menor', 'Baja'],
  ['#007', 'Formato incorrecto de ID de pedido (>9 órdenes)', 'Menor', 'Baja'],
  ['#008', 'Tab "Admin" visible para todos los usuarios', 'Menor', 'Baja'],
];

resumenData.forEach(([id, desc, sev, prio]) => {
  const r = ws.getRow(row);
  r.height = 22;
  const sevC = sevColor(sev);
  r.getCell(1).value = id;
  r.getCell(2).value = desc;
  r.getCell(3).value = `Severidad: ${sev}   |   Prioridad: ${prio}`;
  [1, 2, 3].forEach(i => {
    r.getCell(i).fill = fill(WHITE);
    r.getCell(i).border = border();
    r.getCell(i).alignment = { vertical: 'middle', wrapText: true };
    r.getCell(i).font = { color: { argb: DARK_NAVY }, size: 10, name: 'Calibri' };
  });
  r.getCell(1).font = { bold: true, color: { argb: sevC }, size: 11, name: 'Calibri' };
  r.getCell(1).alignment = { vertical: 'middle', horizontal: 'center' };
  row++;
});

addSeparator();

// ─── Detalle de cada bug ──────────────────────────────────────────────────────
bugs.forEach((bug, idx) => {
  const sevC = sevColor(bug.severidad);

  // Encabezado del bug
  ws.mergeCells(`A${row}:C${row}`);
  const hCell = ws.getCell(`A${row}`);
  hCell.value = `BUG ${bug.num}  —  ${bug.resumen.toUpperCase()}`;
  hCell.font = { bold: true, color: { argb: WHITE }, size: 12, name: 'Calibri' };
  hCell.fill = fill(sevC === RED_CRIT ? '8B0000' : sevC === ORANGE_MAJ ? 'B84400' : sevC === YELLOW_MOD ? '7B5800' : '2E7D32');
  hCell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
  hCell.border = border('FFFFFF');
  ws.getRow(row).height = 28;
  row++;

  // Sub-encabezado de columnas
  ['Categoría', 'Etiqueta', 'Valor'].forEach((h, i) => {
    const c = ws.getRow(row).getCell(i + 1);
    c.value = h;
    c.font = { bold: true, color: { argb: WHITE }, size: 10, name: 'Calibri' };
    c.fill = fill(DARK_NAVY);
    c.alignment = { vertical: 'middle', horizontal: 'center' };
    c.border = border();
  });
  ws.getRow(row).height = 24;
  row++;

  // Bloques de categorías
  addCategoryBlock('ID del Error', [
    ['Número de Error', bug.num],
    ['Nombre del Reportante', bug.reportante],
    ['Desarrollador Asignado', bug.asignado],
    ['Fecha de Registro', bug.registro],
    ['Fecha de Entrega', bug.entrega],
  ], WHITE, MED_BLUE);

  addCategoryBlock('Resumen del Error', [
    ['Resumen', bug.resumen],
    ['URL', bug.url],
  ], LIGHT_BLUE, '1B4F8C');

  addCategoryBlock('Entorno', [
    ['Plataforma', bug.plataforma],
    ['Sistema Operativo', bug.so],
    ['Navegador', bug.navegador],
  ], WHITE, MED_BLUE);

  addCategoryBlock('Detalles del Error', [
    ['Pasos para Reproducir', bug.pasos],
    ['Resultado Esperado', bug.esperado],
    ['Resultado Actual', bug.actual],
  ], LIGHT_BLUE, '1B4F8C');

  addCategoryBlock('Seguimiento', [
    ['Severidad', bug.severidad],
    ['Prioridad', bug.prioridad],
  ], WHITE, MED_BLUE);

  addCategoryBlock('Notas', [
    ['Observaciones', bug.obs],
  ], LIGHT_BLUE, '1B4F8C');

  // Separador entre bugs
  if (idx < bugs.length - 1) {
    addSeparator();
    addSeparator();
  }
});

// ─── Congelar encabezados ─────────────────────────────────────────────────────
ws.views = [{ state: 'frozen', ySplit: 4 }];

// ─── Guardar ──────────────────────────────────────────────────────────────────
const outPath = 'Reporte_Bugs_DistritoGrill.xlsx';
workbook.xlsx.writeFile(outPath).then(() => {
  console.log(`✅ Archivo creado: ${outPath}`);
}).catch(err => {
  console.error('❌ Error:', err);
});
