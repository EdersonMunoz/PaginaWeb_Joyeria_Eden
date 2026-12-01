# Pruebas · Mejora posterior a v1.3.0 · Los más vendidos del inicio

Proyecto: Joyería y Perfumería Edén.
Rama: `feature/inicio-mas-vendidos` · Base: v1.3.0, actualizada con `main` tras el merge del carrito persistente (#76).

## Contexto

La sección «Los más vendidos» del inicio mostraba tres productos fijos escritos en el código. Ahora muestra los productos que realmente más se han vendido, y se actualiza con cada compra.

El backend tiene un endpoint nuevo, `GET /api/productos/mas-vendidos?limite=3`, que cuenta las unidades vendidas en pedidos con estado Pagado, ordena de mayor a menor (ante un empate gana el producto con id menor) y no incluye productos inactivos ni sin stock. Si hay menos productos con ventas que el límite, completa la lista con productos activos sin ventas. El límite por defecto es 3 y el máximo es 10.

En el frontend, el inicio consulta el endpoint y dibuja las tarjetas. Según quién mire la página, la tarjeta responde distinto: el cliente agrega una unidad al carrito con el botón «+», el visitante abre el detalle del producto y el administrador no puede comprar. Si la consulta falla, el inicio avisa «No pudimos cargar los más vendidos.»

Archivos modificados: `Backend/rutas/consultarCatalogo.js`, `Frontend/src/api.js`, `Frontend/src/App.jsx`, `Frontend/src/paginas/Inicio.jsx`, `Frontend/src/paginas/Inicio.css`, `Frontend/src/paginas/InicioUsuario.jsx`, `Frontend/src/productosMasVendidos.js` (nuevo), `Frontend/src/productosMasVendidos.test.js` (nuevo), `Backend/pruebas/mas-vendidos.test.js` (nuevo) y `Backend/pruebas/ayudasCompras.js` (ayuda de pruebas).

## Documentos

- Casos de pruebas unitarias (Excel): `Pruebas_Unitarias_Mas_Vendidos.xlsx` (4 casos de pantalla: MEJ-MV-I1-PU001 a PU004). Enlace de Drive: https://docs.google.com/spreadsheets/d/11-p2YejHmm3ieX2ma6SzsLRRML2IsUnB5YmCvVyyngA/edit?usp=sharing
- Casos de pruebas funcionales (Excel): `Casos_Pruebas_Funcionales_Mas_Vendidos.xlsx` (7 casos en 2 escenarios: MEJ-MV-CA1 y MEJ-MV-CA2). Enlace de Drive: https://docs.google.com/spreadsheets/d/1XMJ8ThLR4bla5LvGZyxKx64xkga6LL-RAnbfeCTuswY/edit?usp=sharing
- Evidencias de pruebas funcionales (Word): `Evidencias_Pruebas_Funcionales_Mas_Vendidos.docx`. Enlace de Drive: https://docs.google.com/document/d/1qfKHi3_jdCqd6CXJIfHLXxmUUbkYxwm-PpXwj56oYgY/edit?usp=sharing

## Pruebas unitarias

Pruebas automáticas (01/12/2026), con `npm test` en cada carpeta, ya con la rama actualizada con `main`:

| Carpeta | Archivo | Pruebas | Resultado |
|---|---|---|---|
| `Backend` | `pruebas/mas-vendidos.test.js` | 7: orden por ventas con desempate por id; límite por defecto e inválidos; máximo de diez; excluye inactivos y sin stock; rellena con productos sin ventas; no cuenta pedidos no pagados; la ruta no se confunde con un id | 185 de 185 OK, 0 fallos |
| `Frontend` | `src/productosMasVendidos.test.js` | 2: formato del precio; acción de la tarjeta según el tipo de usuario | 64 de 64 OK, 0 fallos |

Casos de pantalla del Excel de unitarias (01/12/2026, Iteración 1): los 4 pasaron. Cada uno se comprobó en el navegador y corresponde a una prueba automática:

| Caso | Qué valida | Prueba automática equivalente | Resultado |
|---|---|---|---|
| MEJ-MV-I1-PU001 | Las 3 tarjetas salen de mayor a menor número de ventas y cada precio con signo de pesos y punto de miles ($2.450.000) | `productosMasVendidos.test.js` · formato del precio | OK |
| MEJ-MV-I1-PU002 | El cliente agrega el producto al carrito con el botón «+» | `productosMasVendidos.test.js` · acción de la tarjeta («agregar») | OK |
| MEJ-MV-I1-PU003 | El visitante abre el detalle del producto | `productosMasVendidos.test.js` · acción de la tarjeta («detalle») | OK |
| MEJ-MV-I1-PU004 | El administrador no puede comprar desde la tarjeta | `productosMasVendidos.test.js` · acción de la tarjeta («ninguna») | OK |

Las 7 pruebas del backend no tienen caso de pantalla: se verifican solo con la prueba automática (tabla de arriba). La hoja «Trazabilidad» del Excel relaciona cada caso de pantalla con su prueba del frontend.

## Pruebas funcionales

Se ejecutaron 7 casos en 2 escenarios (01/12/2026, Iteración 1): los 7 pasaron.

| Escenario | Caso | Qué valida | Resultado |
|---|---|---|---|
| MEJ-MV-CA1 · Los tres más vendidos se muestran, se mantienen al día y el inicio avisa si no se pueden cargar | MEJ-MV-CA1-CP001 | El visitante ve tres productos, del que más vendió al que menos, con imagen, nombre y precio | OK |
| | MEJ-MV-CA1-CP002 | Después de una compra, el producto comprado sube en la lista | OK |
| | MEJ-MV-CA1-CP003 | Un producto que el administrador inactiva deja de aparecer | OK |
| | MEJ-MV-CA1-CP004 | Si no se pueden cargar, el inicio muestra «No pudimos cargar los más vendidos.» | OK |
| MEJ-MV-CA2 · Cada tarjeta responde según el tipo de usuario | MEJ-MV-CA2-CP001 | El cliente agrega una unidad al carrito con el botón «+» | OK |
| | MEJ-MV-CA2-CP002 | El visitante abre el detalle del producto desde su nombre | OK |
| | MEJ-MV-CA2-CP003 | El administrador no puede comprar: el botón «+» no hace nada | OK |

Datos de prueba: pedidos pagados de Anillos Dualis Blue (9 unidades), Pendientes Flora Celeste (6), Anillo de Oro (3) y Collar Amatista (2).

Entorno: backend de Express con la base Oracle simulada en memoria y frontend compilado (`vite build`) en Google Chrome controlado con Playwright. Para el CP004 se interrumpió la consulta de los más vendidos.

## Hallazgos

Sin hallazgos en las pruebas funcionales: 7 casos, 7 OK, 0 NOK. Pruebas automáticas: Backend 185 de 185 y Frontend 64 de 64.

Observación de diseño (no es un defecto): el aviso de error del CP004 aparece alineado a la izquierda de la sección, no centrado bajo el título.
