const ExcelJS = require('exceljs');
const wb = new ExcelJS.Workbook();
const ws = wb.addWorksheet('Casos de Prueba', {
  pageSetup: { paperSize: 9, orientation: 'landscape', fitToPage: true }
});

// Colores
const DARK  = '1F3864';
const TEAL  = '1A6B72';
const LTEAL = 'BDD7EE';
const WHITE = 'FFFFFF';
const GRAY  = 'F2F2F2';
const LGRAY = 'E8E8E8';

const f = c => ({ type:'pattern', pattern:'solid', fgColor:{ argb:c } });
const b = () => { const s={style:'thin',color:{argb:'AAAAAA'}}; return {top:s,left:s,bottom:s,right:s}; };

// Anchos
ws.columns = [
  {width:8},   // A Id
  {width:10},  // B Prioridad
  {width:26},  // C Caso de Prueba
  {width:32},  // D Descripción
  {width:12},  // E Fecha
  {width:22},  // F Área Funcional
  {width:22},  // G Funcionalidad
  {width:32},  // H Datos/Acciones
  {width:36},  // I Resultado Esperado
  {width:28},  // J Req Ambiente
  {width:28},  // K Procedimientos especiales
  {width:28},  // L Dependencias
  {width:28},  // M Resultado Obtenido
  {width:12},  // N Estado
  {width:16},  // O Última Fecha Estado
  {width:34},  // P Observaciones / Evidencia
];

let r = 1;

// ── Fila 1: Título ────────────────────────────────────────────────────────────
ws.mergeCells(`A${r}:P${r}`);
Object.assign(ws.getCell(`A${r}`), {
  value:'Casos de Prueba — Distrito Grill',
  font:{bold:true,color:{argb:WHITE},size:16,name:'Calibri'},
  fill:f(DARK), alignment:{vertical:'middle',horizontal:'center'},
});
ws.getRow(r).height = 36; r++;

// ── Fila 2: Meta ──────────────────────────────────────────────────────────────
ws.mergeCells(`A${r}:P${r}`);
Object.assign(ws.getCell(`A${r}`), {
  value:'Elaborado por: Santiago Andres Alfonso Ramírez, Andres Neguib Corredor Rivera   |   Proyecto: Distrito Grill   |   Ciclo de Pruebas: Pruebas Funcionales v1.0',
  font:{bold:true,color:{argb:WHITE},size:10,name:'Calibri'},
  fill:f(TEAL), alignment:{vertical:'middle',horizontal:'left'},
});
ws.getRow(r).height = 22; r++;

// ── Fila 3: Sección "Información para el Seguimiento" ─────────────────────────
ws.mergeCells(`A${r}:L${r}`);
ws.getCell(`A${r}`).value = '';
ws.getCell(`A${r}`).fill = f(DARK);
ws.mergeCells(`M${r}:P${r}`);
Object.assign(ws.getCell(`M${r}`), {
  value:'Información para el Seguimiento',
  font:{bold:true,color:{argb:WHITE},size:11,name:'Calibri'},
  fill:f(TEAL), alignment:{vertical:'middle',horizontal:'center'},
});
ws.getRow(r).height = 24; r++;

// ── Fila 4: Encabezados ───────────────────────────────────────────────────────
const headers = [
  'Id','Prioridad','Caso de Prueba','Descripción','Fecha',
  'Área Funcional /\nSub proceso','Funcionalidad /\nCaracterística',
  'Datos / Acciones\nde Entrada','Resultado Esperado',
  'Requerimientos de\nAmbiente de Pruebas',
  'Procedimientos\nespeciales requeridos',
  'Dependencias con\notros casos de Prueba',
  'Resultado Obtenido','Estado',
  'Última Fecha\nde Estado',
  'Observaciones /\nEvidencia requerida',
];
const hRow = ws.getRow(r);
hRow.height = 44;
headers.forEach((h,i)=>{
  const cell = hRow.getCell(i+1);
  cell.value=h;
  cell.font={bold:true,color:{argb:WHITE},size:9,name:'Calibri'};
  cell.fill=f(DARK);
  cell.alignment={vertical:'middle',horizontal:'center',wrapText:true};
  cell.border=b();
});
r++;

// ── Datos de los 15 casos ─────────────────────────────────────────────────────
const FECHA = '5/12/2026';
const cases = [
  {
    id:'CP-001', prio:'Alta',
    caso:'Carga de la pantalla de inicio',
    desc:'Verificar que la pantalla Home carga correctamente con video de fondo, logo y botón "Ordenar Ahora".',
    area:'Home / Pantalla principal', func:'Carga inicial',
    datos:'-Abrir http://localhost:5173/\n-Esperar 2 segundos',
    esperado:'La pantalla muestra: video de fondo animado, logo "DISTRITO GRILL", subtítulo y botón "Ordenar Ahora" activo.',
    ambiente:'-PC con Google Chrome\n-Conexión a internet (para fuentes y video)',
    proc:'Borrar caché del navegador antes de la prueba.',
    dep:'Ninguna',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura de la pantalla Home completa mostrando el video de fondo y el botón.',
  },
  {
    id:'CP-002', prio:'Alta',
    caso:'Navegación de Home al Menú',
    desc:'Verificar que al presionar "Ordenar Ahora" el usuario es llevado a la vista del menú.',
    area:'Navegación', func:'Botón Ordenar Ahora',
    datos:'-Estar en la pantalla Home\n-Hacer clic en "Ordenar Ahora"',
    esperado:'El sistema navega a la vista del menú con categorías y productos visibles. Animación de transición suave.',
    ambiente:'-PC con Google Chrome\n-App corriendo en localhost:5173',
    proc:'Verificar que la animación de blur/fade ocurre en la transición.',
    dep:'CP-001',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del menú luego de presionar el botón.',
  },
  {
    id:'CP-003', prio:'Alta',
    caso:'Visualización de categorías en el menú',
    desc:'Verificar que todas las categorías (Combos, Hamburguesas, Parrilla, Alitas, Acompañamientos, Bebidas) se muestran en la barra de navegación.',
    area:'Menú / Categorías', func:'Barra de categorías',
    datos:'-Estar en la vista Menú',
    esperado:'La barra superior muestra 6 tabs: Combos, Hamburguesas, Parrilla, Alitas, Acompañamientos, Bebidas. El tab activo se resalta en naranja.',
    ambiente:'-PC con Google Chrome',
    proc:'Revisar que el tab "Combos" esté activo por defecto al ingresar.',
    dep:'CP-002',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura de la barra de categorías con los 6 tabs visibles.',
  },
  {
    id:'CP-004', prio:'Media',
    caso:'Filtrado de productos por categoría',
    desc:'Verificar que al hacer clic en una categoría, los productos mostrados cambian correctamente.',
    area:'Menú / Categorías', func:'Filtrado de productos',
    datos:'-Estar en Menú\n-Hacer clic en tab "Alitas"',
    esperado:'La cuadrícula muestra únicamente productos de la categoría Alitas con sus imágenes, nombres y precios.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que los productos cambien con animación stagger.',
    dep:'CP-003',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura de la cuadrícula mostrando productos de Alitas.',
  },
  {
    id:'CP-005', prio:'Media',
    caso:'Auto-avance del carousel de promociones',
    desc:'Verificar que el carousel de promociones avanza automáticamente cada 5 segundos.',
    area:'Menú / Carousel', func:'Carousel de promociones',
    datos:'-Estar en Menú\n-Esperar 5 segundos sin interacción',
    esperado:'El banner de promoción cambia al siguiente slide automáticamente. Los indicadores (puntos) reflejan el slide activo.',
    ambiente:'-PC con Google Chrome',
    proc:'Cronometrar el cambio. Verificar los 3 slides (Combo Especial, Smash & Wings, Mega Combo).',
    dep:'CP-002',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del carousel en slide 2 o 3 (diferente al inicial).',
  },
  {
    id:'CP-006', prio:'Alta',
    caso:'Agregar producto simple al carrito',
    desc:'Verificar que un producto sin variantes se agrega correctamente al carrito.',
    area:'Carrito / Productos', func:'Botón Agregar',
    datos:'-Estar en Menú\n-Hacer clic en "Agregar" en un producto sin variantes',
    esperado:'El producto se agrega al carrito. El badge rojo sobre el ícono del carrito muestra el número 1.',
    ambiente:'-PC con Google Chrome\n-Carrito vacío al inicio',
    proc:'Confirmar que el badge aparece con animación de escala.',
    dep:'CP-003',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del navbar mostrando el badge rojo con "1" sobre el ícono del carrito.',
  },
  {
    id:'CP-007', prio:'Alta',
    caso:'Modal de selección de variante',
    desc:'Verificar que al agregar un producto con variantes, se abre un modal de selección.',
    area:'Carrito / Variantes', func:'Modal de variantes',
    datos:'-Estar en Menú\n-Hacer clic en "Elige y Agrega" en un producto con variantes (ej: bebida con tamaño)',
    esperado:'Se abre un modal con la imagen del producto, las opciones de variante y el botón "Agregar al Pedido".',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que el fondo se oscurece con overlay al abrir el modal.',
    dep:'CP-006',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del modal de variante abierto sobre el menú.',
  },
  {
    id:'CP-008', prio:'Alta',
    caso:'Visualización y resumen del carrito',
    desc:'Verificar que el panel del carrito muestra correctamente los ítems agregados.',
    area:'Carrito', func:'Panel lateral del carrito',
    datos:'-Haber agregado al menos 1 producto\n-Hacer clic en el ícono del carrito (🛒)',
    esperado:'El panel lateral se despliega desde la derecha mostrando: imagen, nombre, precio y controles de cantidad de cada ítem, más el total.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que el overlay oscurece el fondo y que el panel cierra al hacer clic fuera.',
    dep:'CP-006',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del carrito abierto con ítems, cantidades y total visible.',
  },
  {
    id:'CP-009', prio:'Media',
    caso:'Aumentar cantidad de ítem en carrito',
    desc:'Verificar que el botón (+) incrementa correctamente la cantidad del ítem.',
    area:'Carrito', func:'Control de cantidad (+)',
    datos:'-Carrito abierto con un ítem en cantidad 1\n-Hacer clic en botón (+)',
    esperado:'La cantidad del ítem cambia a 2 y el total del carrito se actualiza automáticamente.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que el total = precio unitario × cantidad.',
    dep:'CP-008',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del carrito mostrando cantidad 2 y el total actualizado.',
  },
  {
    id:'CP-010', prio:'Alta',
    caso:'Eliminar ítem del carrito con botón (–)',
    desc:'Verificar que al reducir la cantidad a 0 con (–), el ítem se elimine del carrito.',
    area:'Carrito', func:'Control de cantidad (–) / Eliminar ítem',
    datos:'-Carrito con ítem en cantidad 1\n-Hacer clic en botón (–)',
    esperado:'El ítem debe desaparecer del carrito cuando la cantidad llega a 0.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar comportamiento del botón (–) cuando qty=1.',
    dep:'CP-008',
    obtenido:'El ítem se elimina correctamente al llegar a cantidad 0.', estado:'APROBADO', fechaEst:FECHA,
    evidencia:'📸 Captura mostrando que el ítem se ha eliminado del carrito.',
  },
  {
    id:'CP-011', prio:'Alta',
    caso:'Proceso de pago y confirmación (Con sesión iniciada)',
    desc:'Verificar el flujo completo de pago cuando el usuario ya ha iniciado sesión.',
    area:'Pago / Checkout', func:'Botón Pagar Pedido',
    datos:'-Usuario logueado\n-Carrito con al menos 1 ítem\n-Hacer clic en "Pagar Pedido"',
    esperado:'1) Botón muestra animación de llama girando (~2 seg).\n2) Aparece modal "¡Pago Exitoso!".\n3) Carrito se vacía automáticamente y pedido se vincula al usuario.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que el modal cierra automáticamente después de 3 segundos.',
    dep:'CP-008, CP-016',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del modal "¡Pago Exitoso!" con ícono verde de verificación.',
  },
  {
    id:'CP-012', prio:'Alta',
    caso:'Botón de búsqueda (lupita) con función',
    desc:'Verificar que el botón de búsqueda (🔍) en el navbar permite buscar productos.',
    area:'Navegación / Búsqueda', func:'Botón Search (lupita)',
    datos:'-Estar en la vista Menú\n-Hacer clic en el ícono de lupa (🔍) en el navbar',
    esperado:'Debe abrirse un campo de búsqueda o barra de texto para filtrar productos por nombre.',
    ambiente:'-PC con Google Chrome',
    proc:'Observar si aparece algún cambio visual o funcional tras el clic.',
    dep:'CP-002',
    obtenido:'Se abre el campo de búsqueda correctamente y permite filtrar productos.', estado:'APROBADO', fechaEst:FECHA,
    evidencia:'📸 Captura del menú mostrando el campo de búsqueda abierto y filtrando.',
  },
  {
    id:'CP-013', prio:'Media',
    caso:'Historial de pedidos en "Mis Pedidos" (Usuario Logueado)',
    desc:'Verificar que la sección "Mis Pedidos" muestra correctamente el historial de órdenes del usuario logueado.',
    area:'Mis Pedidos / Historial', func:'Tabla de historial',
    datos:'-Iniciar sesión\n-Haber realizado al menos 1 pedido\n-Hacer clic en ícono de usuario (👤)',
    esperado:'La tabla muestra el pedido realizado con columnas: ID, Fecha, Productos, Total y Estado.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que solo se muestran los pedidos del usuario actual.',
    dep:'CP-011, CP-016',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura de la tabla "Mis Pedidos" con los pedidos del usuario actual.',
  },
  {
    id:'CP-014', prio:'Alta',
    caso:'Login de administrador',
    desc:'Verificar el acceso al panel administrativo con contraseña correcta e incorrecta.',
    area:'Admin / Autenticación', func:'Formulario de login admin',
    datos:'-Menú → Tab "Admin"\n-Prueba 1: contraseña "1234" (incorrecta)\n-Prueba 2: contraseña "admin123" (correcta)',
    esperado:'P1: Alerta "Contraseña incorrecta".\nP2: Acceso al panel de administración con tabla de pedidos.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que la contraseña se oculte correctamente.',
    dep:'CP-002',
    obtenido:'El resultado obtenido coincide con el esperado sin errores. La contraseña no se expone.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del login y del panel admin tras login exitoso.',
  },
  {
    id:'CP-015', prio:'Media',
    caso:'Gestión de estado de pedidos (Admin)',
    desc:'Verificar que el administrador puede cambiar el estado de un pedido en el panel.',
    area:'Admin / Gestión de pedidos', func:'Selector de estado de pedido',
    datos:'-Estar en el Admin Dashboard\n-En la columna "Acción", cambiar estado de un pedido de "Recibido" a "En Preparación"',
    esperado:'El estado del pedido se actualiza inmediatamente en la tabla. La etiqueta de color cambia a amarillo "PREPARACIÓN".',
    ambiente:'-PC con Google Chrome\n-Sesión de admin iniciada',
    proc:'Verificar que el cambio persiste visualmente sin recargar la página.',
    dep:'CP-014',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del panel admin mostrando el pedido con estado "PREPARACIÓN" actualizado.',
  },
  {
    id:'CP-016', prio:'Alta',
    caso:'Registro e Inicio de Sesión',
    desc:'Verificar que el usuario pueda registrarse e iniciar sesión a través del modal.',
    area:'Autenticación', func:'Modal Login/Registro',
    datos:'-Hacer clic en icono de usuario sin tener sesión\n-Ingresar correo y contraseña\n-Hacer clic en Entrar',
    esperado:'El modal se cierra, la sesión se inicia, aparece "Hola, Usuario" en la barra superior.',
    ambiente:'-PC con Google Chrome',
    proc:'Ninguno.',
    dep:'Ninguna',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura de la barra superior mostrando el saludo con el nombre del usuario.',
  },
  {
    id:'CP-017', prio:'Alta',
    caso:'Redirección a login durante Checkout',
    desc:'Verificar que si el usuario no tiene sesión iniciada, al dar clic en Pagar Pedido, se muestre el login modal y después retome.',
    area:'Checkout / Autenticación', func:'Validación en checkout',
    datos:'-Sin sesión iniciada\n-Carrito con productos\n-Clic en "Pagar Pedido"\n-Completar login',
    esperado:'Se abre el modal de login. Al iniciar sesión exitosamente, se vuelve a abrir el carrito para proceder con el pago.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que se preserve el estado del carrito tras el login.',
    dep:'CP-016, CP-008',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del modal de login abierto sobre el carrito.',
  },
  {
    id:'CP-018', prio:'Media',
    caso:'Independencia del historial de pedidos',
    desc:'Verificar que cada usuario visualice únicamente sus propios pedidos en la sección "Mis Pedidos".',
    area:'Historial / Autenticación', func:'Filtro de historial por usuario',
    datos:'-Hacer pedido con usuario A\n-Cerrar sesión e iniciar con usuario B\n-Ir a "Mis Pedidos"',
    esperado:'El usuario B no ve los pedidos del usuario A. Solo visualiza los asociados a su correo.',
    ambiente:'-PC con Google Chrome',
    proc:'Se puede usar el botón Cerrar Sesión en Mis Pedidos para cambiar de cuenta.',
    dep:'CP-016, CP-011',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura del historial mostrando información exclusiva de la cuenta actual.',
  },
  {
    id:'CP-019', prio:'Baja',
    caso:'Cerrar sesión de usuario',
    desc:'Verificar que al presionar "Cerrar Sesión" se elimina la sesión actual y redirige a la vista principal.',
    area:'Autenticación', func:'Botón Cerrar Sesión',
    datos:'-Sesión iniciada\n-Ir a Mis Pedidos\n-Clic en "Cerrar Sesión"',
    esperado:'Se cierra la sesión, desaparece el saludo en la barra superior y la vista vuelve a Home.',
    ambiente:'-PC con Google Chrome',
    proc:'Verificar que tras esto, intentar ir a "Mis Pedidos" pide login nuevamente.',
    dep:'CP-016',
    obtenido:'El resultado obtenido coincide con el esperado sin errores.', estado:'APROBADO', fechaEst:'12/05/2026',
    evidencia:'📸 Captura de la pantalla principal tras el cierre de sesión.',
  }
];

// ── Escribir filas de datos ───────────────────────────────────────────────────
cases.forEach((c, idx) => {
  const row = ws.getRow(r);
  row.height = 80;
  const bg = idx % 2 === 0 ? WHITE : GRAY;
  const vals = [
    c.id, c.prio, c.caso, c.desc, FECHA,
    c.area, c.func, c.datos, c.esperado,
    c.ambiente, c.proc, c.dep,
    c.obtenido, c.estado, c.fechaEst, c.evidencia
  ];
  vals.forEach((v, i) => {
    const cell = row.getCell(i+1);
    cell.value = v;
    cell.border = b();
    cell.alignment = { vertical:'middle', wrapText:true, horizontal: i===0||i===1||i===4||i===13 ? 'center':'left' };
    cell.font = { size:9, name:'Calibri', color:{argb:DARK} };
    // Color estado
    if (i===13 && v==='FALLIDO') {
      cell.font = {bold:true, size:9, name:'Calibri', color:{argb:'CC0000'}};
      cell.fill = f('FFE0E0');
    } else if (i===13 && v==='APROBADO') {
      cell.font = {bold:true, size:9, name:'Calibri', color:{argb:'1A6B1A'}};
      cell.fill = f('E0FFE0');
    } else {
      cell.fill = f(i<12 ? bg : (i===15 ? 'FFF8E1' : bg));
    }
    // Columnas de seguimiento en azul claro
    if (i >= 12) cell.fill = f(i===15 ? 'FFF8E1' : LTEAL);
    // Columna ID en azul oscuro
    if (i===0) { cell.fill=f(TEAL); cell.font={bold:true,size:10,name:'Calibri',color:{argb:WHITE}}; }
    // Prioridad
    if (i===1) {
      const pc = v==='Alta'?'CC0000': v==='Media'?'FF8800':'1A6B1A';
      cell.font={bold:true,size:9,name:'Calibri',color:{argb:pc}};
    }
  });
  r++;
});

// Congelar primeras 4 filas
ws.views = [{ state:'frozen', ySplit:4 }];

// ── Guardar ───────────────────────────────────────────────────────────────────
wb.xlsx.writeFile('Casos_Prueba_DistritoGrill.xlsx')
  .then(()=> console.log('✅ Casos_Prueba_DistritoGrill.xlsx creado'))
  .catch(e => console.error('❌',e));
