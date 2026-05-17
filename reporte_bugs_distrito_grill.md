# 🐞 Reporte de Bugs — Distrito Grill
**Reportado por:** Santiago Andres Alfonso Ramírez  
**Fecha de Registro:** 5/11/2026 | **Fecha de Entrega:** 5/12/2026  
**URL:** http://localhost:5173/ | **Plataforma:** PC — Windows 11 — Google Chrome  

---

## BUG #001 — Botón de Búsqueda (Lupita) No Funciona

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #001 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | El botón de la lupa (Search) en la barra de navegación no hace nada al ser clicado |
| | URL | http://localhost:5173/ |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Ingresar al menú. 2. Hacer clic en el ícono de la lupa (🔍) en la esquina superior derecha |
| | Resultado Esperado | Debe abrirse una barra de búsqueda o campo de texto para filtrar productos |
| | Resultado Actual | No pasa nada. El botón no tiene ninguna función asignada (`onClick` ausente en el código) |
| **Seguimiento** | Severidad | **Mayor** |
| | Prioridad | Alta |
| **Notas** | Observaciones | El botón existe en la UI pero en el código (línea 178-180 de App.jsx) no tiene handler. Es el bug reportado por el usuario. |

---

## BUG #002 — No Se Puede Eliminar un Artículo del Carrito

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #002 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | Al reducir la cantidad de un ítem hasta 0 con el botón (–), el ítem no se elimina del carrito |
| | URL | http://localhost:5173/ |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Agregar un producto al carrito. 2. Abrir el carrito. 3. Hacer clic en el botón (–) cuando la cantidad es 1 |
| | Resultado Esperado | El ítem debe eliminarse del carrito al llegar a cantidad 0. También debería haber un botón "X" para remover |
| | Resultado Actual | El botón (–) no hace nada cuando la cantidad ya es 1. La función `updateQty` retorna el mismo ítem sin cambios. No existe botón de eliminar (X) por ítem |
| **Seguimiento** | Severidad | **Moderado** |
| | Prioridad | Media |
| **Notas** | Observaciones | Error en línea 111 de App.jsx: `return newQty > 0 ? { ...item, qty: newQty } : item;` — cuando newQty es 0, retorna el item sin modificar en lugar de filtrarlo. No hay botón "X" para remover ítems. |

---

## BUG #003 — Contraseña de Admin Visible en Texto de Marcador (Placeholder)

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #003 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | La contraseña de administrador está expuesta visualmente en el campo de contraseña de la pantalla de login admin |
| | URL | http://localhost:5173/ (vista Admin Login) |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Ir al Menú. 2. Hacer clic en "Admin" en la barra de categorías. 3. Observar el campo de contraseña |
| | Resultado Esperado | El campo de contraseña no debe revelar la contraseña. Solo debe decir "Ingresa tu contraseña" |
| | Resultado Actual | El placeholder del campo muestra `Contraseña (admin123)`, revelando la contraseña a cualquier usuario |
| **Seguimiento** | Severidad | **Crítico** |
| | Prioridad | Alta |
| **Notas** | Observaciones | Error de seguridad en línea 464 de App.jsx: `placeholder="Contraseña (admin123)"`. Cualquier usuario puede acceder al panel administrativo. |

---

## BUG #004 — No Existe Buscador de Pedidos en "Mis Pedidos"

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #004 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | La sección "Mis Pedidos" no tiene ningún campo de búsqueda o filtro para buscar pedidos específicos |
| | URL | http://localhost:5173/ (vista Mis Pedidos) |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Hacer clic en el ícono de usuario (persona) en la barra de navegación. 2. Revisar la página de "Mis Pedidos (Historial)" |
| | Resultado Esperado | Debe existir un campo de búsqueda para buscar pedidos por ID, fecha o producto |
| | Resultado Actual | No existe ningún buscador ni filtro. La tabla muestra todos los pedidos sin opción de filtrar |
| **Seguimiento** | Severidad | **Moderado** |
| | Prioridad | Media |
| **Notas** | Observaciones | La vista de historial (líneas 387-442 de App.jsx) no implementa ningún estado de búsqueda ni filtro en la tabla de pedidos. |

---

## BUG #005 — No Existe Buscador de Pedidos en el Panel de Administrador

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #005 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | El Panel de Administrador no tiene búsqueda ni filtros para gestionar pedidos |
| | URL | http://localhost:5173/ (vista Admin Dashboard) |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Ingresar al Admin (Admin → contraseña: admin123). 2. Revisar el Panel de Gestión de Pedidos |
| | Resultado Esperado | El administrador debe poder buscar/filtrar pedidos por ID, cliente, estado o fecha |
| | Resultado Actual | No existe ningún campo de búsqueda. La tabla lista todos los pedidos sin filtros |
| **Seguimiento** | Severidad | **Moderado** |
| | Prioridad | Media |
| **Notas** | Observaciones | El Admin Dashboard (líneas 476-548 de App.jsx) tampoco tiene búsqueda. Esto afecta la gestión cuando hay muchos pedidos. |

---

## BUG #006 — No Existe Botón Visible "Volver al Inicio" en "Mis Pedidos"

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #006 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | No existe un botón visible para volver a la página de inicio desde "Mis Pedidos" |
| | URL | http://localhost:5173/ (vista Mis Pedidos) |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Ingresar a "Mis Pedidos" (ícono de persona). 2. Intentar volver a la pantalla de inicio |
| | Resultado Esperado | Debe existir un botón visible de "Volver al Inicio" o una barra de navegación que permita regresar fácilmente a la página principal |
| | Resultado Actual | La flecha (←) regresa al Menú, no al Inicio. El logo "DISTRITO GRILL" es clicable pero no está etiquetado como botón de inicio. No existe un botón de "Volver al Inicio" explícito |
| **Seguimiento** | Severidad | **Menor** |
| | Prioridad | Baja |
| **Notas** | Observaciones | Problema relacionado con la navegación y experiencia del usuario. Se recomienda agregar un botón visible de "Volver al Inicio" o una barra de navegación que permita regresar fácilmente a la página principal. (Este es el mismo bug que el #001 del reporte original del usuario.) |

---

## BUG #007 — ID de Pedido con Formato Incorrecto para Más de 9 Órdenes

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #007 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | La generación del ID de pedido produce un formato incorrecto cuando hay más de 9 órdenes |
| | URL | http://localhost:5173/ |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Realizar pedidos hasta que se genere el décimo (ID 10 en adelante). 2. Revisar el ID generado |
| | Resultado Esperado | El ID debería seguir el formato `ORD-010`, `ORD-011`, etc. |
| | Resultado Actual | El código genera `ORD-0010`, `ORD-0011` (doble cero) porque usa el template literal `` `ORD-00${orders.length + 1}` `` sin condicional |
| **Seguimiento** | Severidad | **Menor** |
| | Prioridad | Baja |
| **Notas** | Observaciones | Error cosmético en línea 127 de App.jsx. El formato actual no escala correctamente. Se recomienda usar padding dinámico o un contador más robusto. |

---

## BUG #008 — Tab "Admin" Visible para Todos los Usuarios en el Menú

| Categoría | Etiqueta | Valor |
|---|---|---|
| **ID del Error** | Número de Error | #008 |
| | Nombre del Reportante | Santiago Andres Alfonso Ramírez |
| | Desarrollador Asignado | (Pendiente) |
| | Fecha de Registro | 5/11/2026 |
| | Fecha de Entrega | 5/12/2026 |
| **Resumen del Error** | Resumen | El enlace al Panel de Administrador está visible para cualquier usuario que visite el menú |
| | URL | http://localhost:5173/ (vista Menú) |
| **Entorno** | Plataforma | PC |
| | Sistema Operativo | Windows 11 |
| | Navegador | Google Chrome |
| **Detalles del Error** | Pasos para Reproducir | 1. Ir al Menú. 2. Observar la barra de categorías en la parte inferior del navbar |
| | Resultado Esperado | El acceso al panel de administrador no debería ser visible o fácilmente encontrable por usuarios normales |
| | Resultado Actual | El tab "Admin" con ícono de candado está visible al lado de las categorías del menú para cualquier visitante |
| **Seguimiento** | Severidad | **Menor** |
| | Prioridad | Baja |
| **Notas** | Observaciones | Combinado con el Bug #003 (contraseña visible), esto hace que el panel admin sea completamente inseguro. Se recomienda ocultar este botón o hacerlo accesible solo por URL directa. |

---

## 📊 Resumen de Bugs

| # | Bug | Severidad | Prioridad |
|---|---|---|---|
| 001 | Botón de búsqueda (lupita) no funciona | **Mayor** | Alta |
| 002 | No se puede eliminar ítem del carrito | **Moderado** | Media |
| 003 | Contraseña de admin visible en placeholder | **Crítico** | Alta |
| 004 | Sin buscador en "Mis Pedidos" | **Moderado** | Media |
| 005 | Sin buscador en Panel Admin | **Moderado** | Media |
| 006 | Sin botón "Volver al Inicio" en Mis Pedidos | **Menor** | Baja |
| 007 | Formato incorrecto de ID de pedido (+9 órdenes) | **Menor** | Baja |
| 008 | Tab "Admin" visible para todos los usuarios | **Menor** | Baja |

**Total: 8 bugs encontrados** — 1 Crítico | 1 Mayor | 3 Moderados | 3 Menores
