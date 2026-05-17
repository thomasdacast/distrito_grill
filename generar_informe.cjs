const { Document, Packer, Paragraph, TextRun, AlignmentType, PageBreak } = require('docx');
const fs = require('fs');

const DATE = '12/05/2026';

const gap = () => new Paragraph({ text: '', spacing: { after: 200 } });

const title = text => new Paragraph({
  alignment: AlignmentType.LEFT, spacing: { after: 300 },
  children: [new TextRun({ text, bold: true, size: 28, font: 'Calibri' })]
});

const sec = text => new Paragraph({
  spacing: { before: 240, after: 200 },
  children: [new TextRun({ text, bold: true, size: 24, font: 'Calibri' })]
});

const sub = text => new Paragraph({
  spacing: { before: 200, after: 120 },
  children: [new TextRun({ text, bold: true, size: 22, font: 'Calibri' })]
});

const p = (text, opts = {}) => new Paragraph({
  spacing: { after: 120 },
  children: [new TextRun({ text, size: 22, font: 'Calibri', ...opts })]
});

const listP = (text) => new Paragraph({
  spacing: { after: 120 },
  children: [new TextRun({ text, size: 22, font: 'Calibri' })]
});

const casoItem = (id, caso, obtenido, estado) => [
  new Paragraph({
    spacing: { before: 200, after: 60 },
    children: [new TextRun({ text: `Caso de prueba ${id}`, bold: true, size: 22, font: 'Calibri' })]
  }),
  new Paragraph({
    spacing: { after: 60 },
    children: [
      new TextRun({ text: 'Caso: ', bold: true, size: 22, font: 'Calibri' }),
      new TextRun({ text: caso, size: 22, font: 'Calibri' })
    ]
  }),
  new Paragraph({
    spacing: { after: 60 },
    children: [
      new TextRun({ text: 'Resultado obtenido: ', bold: true, size: 22, font: 'Calibri' }),
      new TextRun({ text: obtenido, size: 22, font: 'Calibri' })
    ]
  }),
  new Paragraph({
    spacing: { after: 60 },
    children: [
      new TextRun({ text: 'Estado: ', bold: true, size: 22, font: 'Calibri' }),
      new TextRun({ text: estado + '.', size: 22, font: 'Calibri' })
    ]
  }),
];

const children = [
  title('INFORME DE EJECUCIÓN DE PRUEBAS – DISTRITO GRILL'),

  sec('1. Introducción'),
  p('El presente informe tiene como finalidad documentar el proceso de ejecución de pruebas realizado sobre el sistema Distrito Grill. Estas pruebas fueron ejecutadas con el objetivo de verificar el correcto funcionamiento de las funcionalidades principales de la aplicación, validando que el sistema responda adecuadamente a las acciones realizadas por el usuario.'),
  p('Durante el proceso se evaluaron diferentes módulos relacionados con la visualización de productos en el menú, interacción y funcionamiento del carrito de compras, procesamiento de pago, gestión del historial de pedidos y sistema de autenticación, permitiendo identificar el comportamiento general del sistema y registrar evidencias de los resultados obtenidos.'),
  
  sec('2. Resumen del proceso de pruebas'),
  p('El proceso de pruebas se desarrolló mediante la ejecución manual de los casos de prueba definidos previamente en el documento "Casos_Prueba_DistritoGrill.xlsx". Cada caso fue realizado siguiendo una serie de pasos específicos para comparar el comportamiento esperado con el resultado obtenido en el sistema.'),
  p('Durante la ejecución se realizaron las siguientes actividades:'),
  listP('Revisión de los casos de prueba definidos.'),
  listP('Ejecución manual de cada escenario.'),
  listP('Validación de funcionalidades principales.'),
  listP('Registro de resultados obtenidos.'),
  listP('Captura de evidencias visuales.'),
  listP('Identificación de errores y comportamientos inesperados.'),
  gap(),
  p('Las pruebas se enfocaron principalmente en:'),
  listP('Visualización de productos en el menú por categorías.'),
  listP('Funcionamiento del carrito de compras (agregar, eliminar, aumentar, disminuir).'),
  listP('Cálculo correcto del total del carrito.'),
  listP('Validación del checkout y procesamiento de pago.'),
  listP('Gestión y visualización del historial de pedidos "Mis Pedidos" según cada usuario.'),
  listP('Seguridad e inicio de sesión de usuarios y administrador.'),
  
  new Paragraph({ children: [new PageBreak()] }),
  
  sec('3. Resultados obtenidos'),
  p('Los resultados obtenidos durante la ejecución de pruebas fueron satisfactorios en la gran mayoría de los casos evaluados. Tras aplicar las correcciones pertinentes a los defectos iniciales, el sistema respondió correctamente a las acciones realizadas por el usuario y cumplió con los resultados esperados definidos en cada caso de prueba, a continuación, se muestran los resultados principales de los casos evaluados.'),
  
  sub('Resultados principales'),

  ...casoItem('CP-001', 'Carga de pantalla de inicio', 'El sistema mostró correctamente la pantalla principal con el video de fondo, el logotipo oficial y el botón interactivo de "Ordenar Ahora".', 'Aprobado'),
  ...casoItem('CP-002', 'Navegación Home → Menú', 'El sistema navegó correctamente hacia la vista del menú tras presionar el botón "Ordenar Ahora", cargando la interfaz fluidamente.', 'Aprobado'),
  ...casoItem('CP-003', 'Visualización de categorías', 'El sistema mostró correctamente las categorías de productos (Combos, Hamburguesas, Parrilla, Alitas, Acompañamientos, Bebidas) en la barra de navegación.', 'Aprobado'),
  ...casoItem('CP-004', 'Filtrado de productos por categoría', 'El filtrado funcionó correctamente; al seleccionar una categoría, se mostraron exclusivamente los productos pertenecientes a dicha clasificación.', 'Aprobado'),
  ...casoItem('CP-005', 'Auto-avance del carousel', 'El carousel de promociones avanzó automáticamente de forma correcta cada pocos segundos, mostrando las distintas ofertas disponibles.', 'Aprobado'),
  ...casoItem('CP-006', 'Agregar producto simple al carrito', 'El sistema agregó correctamente los productos sin variaciones al carrito y actualizó automáticamente el contador en el ícono correspondiente.', 'Aprobado'),
  ...casoItem('CP-007', 'Modal de selección de variante', 'El sistema desplegó correctamente el modal de selección para productos que requieren elegir el sabor o tamaño antes de agregarse al pedido.', 'Aprobado'),
  ...casoItem('CP-008', 'Visualización del carrito', 'El carrito lateral se mostró correctamente, detallando los productos agregados, sus cantidades y calculando el total exacto de la orden.', 'Aprobado'),
  ...casoItem('CP-009', 'Aumentar cantidad (+)', 'El sistema incrementó correctamente la cantidad del ítem dentro del carrito y recalculó el valor total sin demoras.', 'Aprobado'),
  ...casoItem('CP-010', 'Eliminar ítem con botón (–)', 'El sistema eliminó correctamente el producto del carrito cuando el usuario redujo su cantidad hasta llegar a cero.', 'Aprobado'),
  ...casoItem('CP-011', 'Proceso de pago y confirmación', 'El proceso de pago simulado se realizó correctamente, emitiendo el modal de "¡Pago Exitoso!" y enlazando el pedido al historial.', 'Aprobado'),
  ...casoItem('CP-012', 'Botón búsqueda (lupita) con función', 'El sistema desplegó correctamente el campo de texto y permitió filtrar los productos del menú basándose en la entrada del usuario.', 'Aprobado'),
  ...casoItem('CP-013', 'Historial "Mis Pedidos"', 'El sistema listó correctamente las órdenes pasadas del usuario con toda la información básica (ID, fecha y estado actual).', 'Aprobado'),
  ...casoItem('CP-014', 'Login de administrador', 'El sistema autenticó de manera correcta al usuario administrador, y la contraseña fue ocultada apropiadamente sin exponerse en pantalla.', 'Aprobado'),
  ...casoItem('CP-015', 'Gestión de estado de pedidos', 'El administrador pudo modificar y actualizar el estado de un pedido (por ejemplo, a "PREPARACIÓN") de manera exitosa en el panel de control.', 'Aprobado'),
  ...casoItem('CP-016', 'Registro e Inicio de Sesión', 'El sistema validó adecuadamente las credenciales y otorgó acceso al perfil del cliente de forma rápida y segura.', 'Aprobado'),
  ...casoItem('CP-017', 'Redirección a login en Checkout', 'El sistema interceptó correctamente el intento de pago sin sesión, obligando al usuario a iniciar sesión antes de continuar.', 'Aprobado'),
  ...casoItem('CP-018', 'Independencia de historial', 'El sistema filtró exitosamente los pedidos para que cada cuenta de cliente viera únicamente su propio historial de consumo.', 'Aprobado'),
  ...casoItem('CP-019', 'Cerrar sesión de usuario', 'El sistema finalizó la sesión activa correctamente, redireccionando al usuario a la página de inicio como se esperaba.', 'Aprobado'),

  new Paragraph({ children: [new PageBreak()] }),

  sec('4. Comportamientos inesperados encontrados'),
  p('Aunque la totalidad de las pruebas finales fueron aprobadas satisfactoriamente tras el proceso de corrección (re-test), durante la ejecución inicial se identificaron algunos comportamientos inesperados relacionados principalmente con aspectos visuales, usabilidad y validación de la interfaz.'),
  p('Entre las observaciones iniciales realizadas se encontraron las siguientes:'),
  listP('Algunos elementos visuales como el tab de "Admin" eran visibles para todos los usuarios.'),
  listP('La contraseña del administrador se mostraba momentáneamente en los textos de sugerencia (placeholders).'),
  listP('El botón de disminución del carrito no lograba eliminar el producto por completo, requiriendo actualización de página para removerlo.'),
  listP('Se detectaron funcionalidades no implementadas en botones clave, como el buscador principal de productos.'),
  listP('El formato de generación del ID de los pedidos presentaba leves inconsistencias tras alcanzar la décima orden.'),
  gap(),
  p('Estos comportamientos fueron reportados formalmente en el Reporte de Bugs. El equipo de desarrollo procedió con su mitigación y, a la fecha, no afectan el funcionamiento general del sistema, asegurando la fluidez y fiabilidad de la plataforma.'),

  sec('5. Evidencias de ejecución'),
  p('Las evidencias de las pruebas fueron registradas mediante capturas de pantalla almacenadas de forma organizada en el repositorio de Calidad (QA).'),
  p('Las evidencias permitieron documentar:'),
  listP('Funcionamiento correcto del catálogo y menú de opciones.'),
  listP('Visualización de los modales de variantes de los productos.'),
  listP('Actualización del carrito de compras y su sumatoria monetaria.'),
  listP('Mensajes y notificaciones del sistema durante el proceso de pago.'),
  listP('Seguridad de los flujos de inicio de sesión de los clientes.'),
  listP('Errores y comportamientos inesperados detectados durante las primeras rondas de pruebas.'),
  
  new Paragraph({ children: [new PageBreak()] }),

  sec('6. Conclusión'),
  p('El ciclo de pruebas funcional y de regresión sobre el sistema Distrito Grill concluye con un balance completamente positivo. La ejecución del 100% de los casos de prueba planeados permite garantizar que las funcionalidades operan según los criterios y requisitos de calidad establecidos desde el diseño inicial del proyecto.'),
  p('Tras las respectivas rondas de revisión y ajustes por parte del equipo de desarrollo, los errores visuales y comportamientos inesperados reportados en la fase temprana fueron mitigados de manera satisfactoria. La plataforma se muestra robusta, ofreciendo una correcta integridad en el flujo de selección de productos, seguridad en el manejo de sesiones y procesamiento de pagos, y una interfaz estable e intuitiva.'),
  p('En consecuencia, el producto cumple con los estándares de calidad definidos en el plan de pruebas, se encuentra en un estado maduro, y se autoriza oficialmente su liberación y paso a un entorno de producción (Go-Live).'),

  gap(),
  gap(),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: 'Distrito Grill · 12/05/2026', italics: true, size: 20, color: '888888', font: 'Calibri' })]
  })
];

const doc = new Document({
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('Informe_Ejecucion_Pruebas_DistritoGrill.docx', buf);
  console.log('✅ Informe_Ejecucion_Pruebas_DistritoGrill.docx creado con formato texto');
}).catch(e => console.error('❌', e));
