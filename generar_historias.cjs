const ExcelJS = require('exceljs');

const workbook = new ExcelJS.Workbook();
const ws = workbook.addWorksheet('Historias de Usuario', {
  pageSetup: { paperSize: 9, orientation: 'landscape', fitToPage: true }
});

// ─── Colores ────────────────────────────────────────────────────────────────
const DARK_NAVY   = '1F3864';   // encabezados oscuros
const MED_BLUE    = '2E5FA3';   // "Enunciado de la Historia" / "Criterios de Aceptación"
const LIGHT_BLUE  = 'BDD7EE';   // filas alternas claras
const WHITE       = 'FFFFFF';
const GRAY_ROW    = 'F2F2F2';   // separador entre HUs
const ACCENT_BLUE = 'D6E4F7';   // fila de criterios pares

// ─── Anchos de columna ───────────────────────────────────────────────────────
//  A   B      C               D               E        F                     G                H           I
ws.columns = [
  { key:'id',     width: 16 },  // A - ID Historia
  { key:'rol',    width: 14 },  // B - Rol
  { key:'feat',   width: 26 },  // C - Característica
  { key:'razon',  width: 26 },  // D - Razón
  { key:'num',    width: 11 },  // E - Nº Escenario
  { key:'titulo', width: 32 },  // F - Criterio (Título)
  { key:'ctx',    width: 46 },  // G - Contexto
  { key:'evento', width: 50 },  // H - Evento
  { key:'result', width: 60 },  // I - Resultado
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const boldWhite = (sz=11) => ({ font:{ bold:true, color:{argb:WHITE}, size:sz, name:'Calibri' } });
const boldDark  = (sz=11) => ({ font:{ bold:true, color:{argb:'1F3864'}, size:sz, name:'Calibri' } });
const normal    = ()      => ({ font:{ color:{argb:'1F3864'}, size:10, name:'Calibri' } });

function fill(argb){ return { type:'pattern', pattern:'solid', fgColor:{argb} }; }

function border(){
  const s = { style:'thin', color:{argb:'BDD7EE'} };
  return { top:s, left:s, bottom:s, right:s };
}

function setRow(row, bg, fontStyle, wrapText=true){
  row.eachCell({ includeEmpty:true }, cell => {
    cell.fill   = fill(bg);
    cell.font   = fontStyle.font;
    cell.border = border();
    cell.alignment = { vertical:'middle', wrapText, horizontal:'left' };
  });
  row.height = 28;
}

// ─── FILA 1: Título principal ─────────────────────────────────────────────────
ws.mergeCells('A1:I1');
const r1 = ws.getRow(1);
r1.height = 36;
const c1 = ws.getCell('A1');
c1.value = 'Historias de Usuario — Distrito Grill';
c1.font  = { bold:true, color:{argb:WHITE}, size:16, name:'Calibri' };
c1.fill  = fill(DARK_NAVY);
c1.alignment = { vertical:'middle', horizontal:'center' };

// ─── FILA 2: Elaborado por ───────────────────────────────────────────────────
ws.mergeCells('A2:I2');
const r2 = ws.getRow(2);
r2.height = 22;
const c2 = ws.getCell('A2');
c2.value = 'Elaborado por: Santiago Andres Alfonso Ramírez, Andres Neguib Corredor Rivera';
c2.font  = { bold:true, color:{argb:WHITE}, size:11, name:'Calibri' };
c2.fill  = fill(MED_BLUE);
c2.alignment = { vertical:'middle', horizontal:'left' };
c2.border = border();

// ─── FILA 3: Secciones "Enunciado" + "Criterios de Aceptación" ──────────────
ws.mergeCells('A3:G3');   // Enunciado de la Historia
ws.mergeCells('H3:I3');   // Criterios de Aceptación

const sec1 = ws.getCell('A3');
sec1.value = 'Enunciado de la Historia';
sec1.font  = boldWhite(12).font;
sec1.fill  = fill(MED_BLUE);
sec1.alignment = { vertical:'middle', horizontal:'center' };

const sec2 = ws.getCell('H3');
sec2.value = 'Criterios de Aceptación';
sec2.font  = boldWhite(12).font;
sec2.fill  = fill(DARK_NAVY);
sec2.alignment = { vertical:'middle', horizontal:'center' };

ws.getRow(3).height = 26;
[sec1, sec2].forEach(c => c.border = border());

// ─── FILA 4: Encabezados de columna ─────────────────────────────────────────
const headers = [
  'Identificador (ID)\nde la Historia',
  'Rol',
  'Característica /\nFuncionalidad',
  'Razón / Resultado',
  'Número (#)\nde Escenario',
  'Criterio de Aceptación\n(Título)',
  'Contexto',
  'Evento',
  'Resultado / Comportamiento esperado',
];
const rH = ws.getRow(4);
rH.height = 40;
headers.forEach((h, i) => {
  const cell = rH.getCell(i+1);
  cell.value = h;
  cell.font  = boldWhite(10).font;
  cell.fill  = fill(DARK_NAVY);
  cell.alignment = { vertical:'middle', horizontal:'center', wrapText:true };
  cell.border = border();
});

// ─── DATOS de cada HU ───────────────────────────────────────────────────────
const HUs = [
  {
    id:'HU-01\nPrioridad: Alta',
    rol:'Como un\nCliente',
    feat:'Necesito visualizar\nel menú de productos\ndisponibles',
    razon:'Con la finalidad de\nelegir los platos\nde mi interés.',
    scenarios:[
      {
        num:1,
        titulo:'Visualización de categorías',
        ctx:'En caso de que el cliente quiera ingresar al catálogo de productos del restaurante',
        evento:'Cuando el cliente presione "Ordenar Ahora" en la pantalla de inicio',
        result:'El sistema muestra las categorías: Combos, Hamburguesas, Parrilla, Alitas, Acompañamientos y Bebidas en la barra de navegación superior'
      },
      {
        num:2,
        titulo:'Filtrado por categoría',
        ctx:'En caso de que el cliente quiera ver solo una categoría específica',
        evento:'Cuando el cliente haga clic en una categoría de la barra de navegación',
        result:'El sistema filtra y muestra únicamente los productos de la categoría seleccionada con animación de transición'
      },
      {
        num:3,
        titulo:'Información del producto',
        ctx:'En caso de que el cliente quiera ver el nombre, imagen y precio de un plato',
        evento:'Cuando el cliente visualice un producto en la cuadrícula del menú',
        result:'El sistema muestra el nombre del plato, imagen, descripción y precio en COP junto al botón "Agregar" o "Elige y Agrega"'
      },
      {
        num:4,
        titulo:'Carousel de promociones',
        ctx:'En caso de que haya promociones o combos destacados activos',
        evento:'Cuando el cliente ingrese al menú y espere unos segundos',
        result:'El sistema avanza automáticamente el carousel de promociones cada 5 segundos, mostrando combos y ofertas del restaurante'
      },
    ]
  },
  {
    id:'HU-02\nPrioridad: Alta',
    rol:'Como un\nCliente',
    feat:'Necesito agregar\nproductos al carrito',
    razon:'Con la finalidad de\nrealizar posteriormente\nun pedido.',
    scenarios:[
      {
        num:1,
        titulo:'Agregar producto simple',
        ctx:'En caso de que el cliente seleccione un producto sin variantes',
        evento:'Cuando el cliente presione "Agregar" en un producto sin variantes',
        result:'El sistema agrega el producto al carrito y actualiza el contador numérico (badge rojo) en el ícono del carrito'
      },
      {
        num:2,
        titulo:'Agregar producto con variante',
        ctx:'En caso de que el producto tenga opciones de personalización',
        evento:'Cuando el cliente presione "Elige y Agrega" en un producto con variantes',
        result:'El sistema abre un modal con la imagen del producto y las opciones disponibles, permitiendo seleccionar antes de agregar'
      },
      {
        num:3,
        titulo:'Actualización del carrito',
        ctx:'En caso de que el cliente agregue varios productos al carrito',
        evento:'Cuando el cliente haya agregado varios productos y abra el carrito',
        result:'El sistema muestra cada ítem con su imagen, nombre, precio unitario y botones (+) y (–) para ajustar cantidad, más el total'
      },
      {
        num:4,
        titulo:'Visualización del carrito',
        ctx:'En caso de que existan productos agregados y el cliente abra el carrito',
        evento:'Cuando el cliente abra el ícono del carrito en la barra de navegación',
        result:'El sistema despliega el panel lateral del carrito mostrando el listado completo de productos seleccionados con el total a pagar'
      },
    ]
  },
  {
    id:'HU-03\nPrioridad: Alta',
    rol:'Como un\nCliente',
    feat:'Necesito realizar el\npago de mi pedido',
    razon:'Con la finalidad de\nconfirmar y enviar\nmi orden al restaurante.',
    scenarios:[
      {
        num:1,
        titulo:'Iniciar proceso de pago',
        ctx:'En caso de que el cliente tenga productos en el carrito y desee pagar',
        evento:'Cuando el cliente tenga productos en el carrito y presione "Pagar Pedido"',
        result:'El sistema inicia el proceso de pago y deshabilita el botón para evitar doble envío'
      },
      {
        num:2,
        titulo:'Procesando el pago',
        ctx:'En caso de que el cliente confirme el pedido',
        evento:'Cuando el sistema esté procesando el pago',
        result:'El sistema muestra una animación de carga (ícono de llama girando) durante ~2 segundos indicando que el pedido está en proceso'
      },
      {
        num:3,
        titulo:'Confirmación de pago exitoso',
        ctx:'En caso de que el pago sea procesado correctamente',
        evento:'Cuando el pago sea procesado exitosamente',
        result:'El sistema muestra un modal "¡Pago Exitoso!" con ícono verde de verificación e indica que el pedido fue recibido'
      },
      {
        num:4,
        titulo:'Registro del nuevo pedido',
        ctx:'En caso de que el pago sea exitoso y el sistema genere la orden',
        evento:'Cuando el pago sea confirmado por el sistema',
        result:'El sistema genera un ID de pedido (ORD-00X), limpia el carrito, cierra el panel y registra la orden con estado "Recibido"'
      },
    ]
  },
  {
    id:'HU-04\nPrioridad: Media',
    rol:'Como un\nCliente',
    feat:'Necesito consultar\nel historial de\nmis pedidos',
    razon:'Con la finalidad de\nhacer seguimiento\nal estado de mis órdenes.',
    scenarios:[
      {
        num:1,
        titulo:'Acceso a "Mis Pedidos"',
        ctx:'En caso de que el cliente quiera ver sus pedidos anteriores',
        evento:'Cuando el cliente haga clic en el ícono de usuario (👤) en la barra de navegación',
        result:'El sistema navega a la vista "Mis Pedidos (Historial)" y muestra la sección de seguimiento de órdenes'
      },
      {
        num:2,
        titulo:'Listado de pedidos',
        ctx:'En caso de que el cliente tenga pedidos registrados en el sistema',
        evento:'Cuando el cliente acceda a "Mis Pedidos" y tenga órdenes registradas',
        result:'El sistema muestra una tabla con columnas: ID Pedido, Fecha, Productos, Total y Estado de cada orden realizada'
      },
      {
        num:3,
        titulo:'Estado del pedido',
        ctx:'En caso de que el cliente quiera conocer el estado actual de su pedido',
        evento:'Cuando el cliente consulte el estado de su pedido en la tabla',
        result:'El sistema muestra el estado con etiqueta de color: RECIBIDO (azul), PREPARACIÓN (amarillo), LISTO (verde), ENTREGADO (gris)'
      },
      {
        num:4,
        titulo:'Sin pedidos registrados',
        ctx:'En caso de que el cliente no haya realizado ningún pedido aún',
        evento:'Cuando el cliente acceda a "Mis Pedidos" sin órdenes previas',
        result:'El sistema muestra el mensaje: "Aún no has realizado pedidos." en el centro de la tabla'
      },
    ]
  },
  {
    id:'HU-05\nPrioridad: Alta',
    rol:'Como un\nAdministrador',
    feat:'Necesito acceder al\npanel de administración',
    razon:'Con la finalidad de\ngestionar de forma segura\nel sistema de pedidos.',
    scenarios:[
      {
        num:1,
        titulo:'Acceso al login de administrador',
        ctx:'En caso de que el administrador quiera ingresar al panel',
        evento:'Cuando el administrador haga clic en el tab "Admin" (ícono de candado 🔒) en la barra del menú',
        result:'El sistema navega a la pantalla de login administrativo con formulario de contraseña y el logo "Distrito Grill | Acceso Administrativo"'
      },
      {
        num:2,
        titulo:'Contraseña incorrecta',
        ctx:'En caso de que el administrador ingrese credenciales incorrectas',
        evento:'Cuando el administrador ingrese una contraseña incorrecta y presione "Ingresar al Panel"',
        result:'El sistema muestra una alerta indicando "Contraseña incorrecta" y no permite el acceso al panel'
      },
      {
        num:3,
        titulo:'Acceso exitoso al panel',
        ctx:'En caso de que el administrador ingrese la contraseña correcta',
        evento:'Cuando el administrador ingrese la contraseña correcta y presione "Ingresar al Panel"',
        result:'El sistema valida las credenciales y navega al Panel de Gestión de Pedidos con todas las órdenes activas'
      },
      {
        num:4,
        titulo:'Cierre de sesión',
        ctx:'En caso de que el administrador desee salir del panel administrativo',
        evento:'Cuando el administrador presione el botón "Cerrar Sesión" en el panel',
        result:'El sistema cierra la sesión administrativa y redirige al usuario a la pantalla de inicio del restaurante'
      },
    ]
  },
  {
    id:'HU-06\nPrioridad: Media',
    rol:'Como un\nAdministrador',
    feat:'Necesito gestionar\nlos pedidos realizados',
    razon:'Con la finalidad de\nllevar el control del\nestado de las órdenes\nen tiempo real.',
    scenarios:[
      {
        num:1,
        titulo:'Visualización de todos los pedidos',
        ctx:'En caso de que el administrador ingrese al panel y consulte las órdenes',
        evento:'Cuando el administrador ingrese al panel y visualice "Gestión de Pedidos"',
        result:'El sistema muestra la lista completa de pedidos con columnas: ID Pedido, Fecha, Cliente, Productos, Total, Estado y Acción'
      },
      {
        num:2,
        titulo:'Información del pedido',
        ctx:'En caso de que existan pedidos registrados en el sistema',
        evento:'Cuando el administrador consulte la tabla de pedidos',
        result:'El sistema muestra los datos de cada orden: nombre del cliente, productos ordenados, total en COP y estado actual del pedido'
      },
      {
        num:3,
        titulo:'Cambio de estado del pedido',
        ctx:'En caso de que el administrador seleccione un pedido y actualice su estado',
        evento:'Cuando el administrador despliegue el menú "Acción" y seleccione un nuevo estado',
        result:'El sistema actualiza inmediatamente el estado del pedido y cambia la etiqueta de color: Recibido→Preparación→Listo→Entregado'
      },
      {
        num:4,
        titulo:'Confirmación del cambio de estado',
        ctx:'En caso de que el administrador confirme el nuevo estado del pedido',
        evento:'Cuando el administrador confirme el cambio de estado mediante el selector desplegable',
        result:'El sistema guarda el nuevo estado y lo refleja en tiempo real en la tabla del panel sin necesidad de recargar la página'
      },
    ]
  },
];

// ─── Escribir filas de datos ──────────────────────────────────────────────────
let rowIdx = 5;
let altToggle = false;

HUs.forEach((hu, huIdx) => {
  const startRow = rowIdx;
  const count = hu.scenarios.length;  // siempre 4

  hu.scenarios.forEach((sc, scIdx) => {
    const row = ws.getRow(rowIdx);
    row.height = 52;

    // Solo en la primera fila del bloque: ID, Rol, Feat, Razón
    if(scIdx === 0){
      ws.getCell(`A${rowIdx}`).value = hu.id;
      ws.getCell(`B${rowIdx}`).value = hu.rol;
      ws.getCell(`C${rowIdx}`).value = hu.feat;
      ws.getCell(`D${rowIdx}`).value = hu.razon;
    }

    ws.getCell(`E${rowIdx}`).value = sc.num;
    ws.getCell(`F${rowIdx}`).value = sc.titulo;
    ws.getCell(`G${rowIdx}`).value = sc.ctx;
    ws.getCell(`H${rowIdx}`).value = sc.evento;
    ws.getCell(`I${rowIdx}`).value = sc.result;

    // Colores alternos por escenario
    const bg = scIdx % 2 === 0 ? WHITE : LIGHT_BLUE;

    row.eachCell({ includeEmpty:true }, (cell, colNum) => {
      cell.fill   = fill(bg);
      cell.font   = { color:{argb:'1F3864'}, size:10, name:'Calibri' };
      cell.border = border();
      cell.alignment = { vertical:'middle', wrapText:true, horizontal: colNum===5 ? 'center' : 'left' };
    });

    // Fuerza color de las celdas combinadas (A-D solo en scIdx=0)
    if(scIdx === 0){
      ['A','B','C','D'].forEach(col => {
        const cell = ws.getCell(`${col}${rowIdx}`);
        cell.fill = fill(altToggle ? ACCENT_BLUE : WHITE);
        cell.font = { bold:true, color:{argb:DARK_NAVY}, size:10, name:'Calibri' };
        cell.alignment = { vertical:'middle', wrapText:true };
      });
    }

    rowIdx++;
  });

  // Merge A, B, C, D verticalmente para el bloque del HU
  ['A','B','C','D'].forEach(col => {
    ws.mergeCells(`${col}${startRow}:${col}${startRow+count-1}`);
    const cell = ws.getCell(`${col}${startRow}`);
    cell.alignment = { vertical:'middle', wrapText:true, horizontal: col==='E' ? 'center' : 'left' };
  });

  // Fila separadora gris entre HUs
  if(huIdx < HUs.length - 1){
    const sepRow = ws.getRow(rowIdx);
    ws.mergeCells(`A${rowIdx}:I${rowIdx}`);
    ws.getCell(`A${rowIdx}`).fill   = fill(GRAY_ROW);
    ws.getCell(`A${rowIdx}`).value  = '';
    ws.getCell(`A${rowIdx}`).border = border();
    sepRow.height = 8;
    rowIdx++;
  }

  altToggle = !altToggle;
});

// ─── Congelar encabezados ─────────────────────────────────────────────────────
ws.views = [{ state:'frozen', ySplit:4 }];

// ─── Guardar ─────────────────────────────────────────────────────────────────
const outPath = 'Historias_Usuario_DistritoGrill.xlsx';
workbook.xlsx.writeFile(outPath).then(() => {
  console.log(`✅ Archivo creado: ${outPath}`);
}).catch(err => {
  console.error('❌ Error:', err);
});
