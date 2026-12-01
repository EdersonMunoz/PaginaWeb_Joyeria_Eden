# Pruebas · Mejora posterior a v1.3.0 · Carrito persistente

Proyecto: Joyería y Perfumería Edén.
Rama: `fix/carrito-persistente` · Base: v1.3.0 (95517d5).

## Contexto

Al revisar el proyecto después de cerrar el Sprint 4 se detectó un defecto en el carrito (Sprint 3, HE3): el carrito y el cupón vivían solo en memoria de la aplicación, por lo que al recargar la página (F5) se perdían los productos agregados y el cupón aplicado.

La corrección guarda el carrito y el cupón en el navegador **por cuenta de cliente** (clave `eden.carrito.<id de usuario>`), los recupera al cargar la página y los sincroniza con el catálogo actual (precio, stock y productos inactivos) con la función ya existente `sincronizarCarrito`. Al completar la compra el carrito guardado se borra.

Archivos modificados: `Frontend/src/App.jsx`, `Frontend/src/carrito.js` (solo un comentario), `Frontend/src/carritoGuardado.js` (nuevo) y `Frontend/src/carritoGuardado.test.js` (nuevo). No se modificó el backend.

## Documentos

- Casos de pruebas unitarias (Excel): `Pruebas_Unitarias_Carrito_Persistente_v2` (4 casos de pantalla, PU001 a PU004). [Ver en Drive](https://docs.google.com/spreadsheets/d/1nyu73GbOGhs8QU9eR03m28XUrD2Z2ua9TqieRBk_n4A/edit?usp=sharing)
- Casos de pruebas funcionales (Excel): `Casos_Pruebas_Funcionales_Carrito_Persistente.xlsx` (5 casos en 2 escenarios: MEJ-CARR-CA1 y MEJ-CARR-CA2). [Ver en Drive](https://docs.google.com/spreadsheets/d/1JZFrG9ogPnqgYVHKlf0W4QgrGtc53sp4ZRoxP_kXmPQ/edit?usp=sharing)
- Evidencias de pruebas funcionales (Word): `Evidencias_Pruebas_Funcionales_Carrito_Persistente.docx`. [Ver en Drive](https://docs.google.com/document/d/1tpoVYdOEAk-e9am57jppDUBP3TjMXqZo5PiXEtarqUM/edit?usp=sharing)

## Pruebas unitarias

Se hicieron en dos niveles:

1. **Automáticas:** `Frontend/src/carritoGuardado.test.js` (5 pruebas con `node --test`, dentro del total de 62 del Frontend). Se ejecutan con `npm test` dentro de `Frontend`. Resultado (01/12/2026): 62 de 62 OK, 0 fallos.
2. **De pantalla:** 4 casos en el Excel de unitarias (PU001 a PU004), con las capturas «Datos ingresados» y «Resultados», como en los sprints anteriores. Resultado (01/12/2026): 4 OK, 0 NOK. Entorno: backend de Express con Oracle simulado en memoria y frontend en Google Chrome (Playwright); ver la hoja «Notas» del Excel.

### Relación entre los casos de pantalla y las pruebas automáticas

| Caso de pantalla | Defecto que cubre | Prueba automática equivalente (`carritoGuardado.test.js`) |
|---|---|---|
| PU001 | El carrito se perdía al recargar la página (productos y cantidades) | «guarda y carga el carrito y el cupón» |
| PU002 | El cupón aplicado se perdía al recargar la página | «guarda y carga el carrito y el cupón» |
| PU003 | El carrito guardado debe ser de cada cuenta y no mezclarse con el de otra | «mantiene separados los carritos de distintas cuentas» |
| PU004 | Al completar la compra el carrito guardado se borra y no reaparece al recargar | «borra solo el carrito de la cuenta indicada» (el vaciado al pagar solo se comprueba en el navegador) |

Las otras dos pruebas automáticas («no guarda ni carga si no hay usuario» y «tolera errores del almacenamiento») no tienen caso de pantalla.

## Pruebas funcionales

Se ejecutaron 5 casos en 2 escenarios (01/12/2026, Iteración 1): los 5 pasaron.

| Escenario | Caso | Qué valida | Resultado |
|---|---|---|---|
| MEJ-CARR-CA1 · El carrito y el cupón se conservan al recargar y no se mezclan entre cuentas | MEJ-CARR-CA1-CP001 | Los productos y las cantidades siguen en el carrito tras recargar (F5) | OK |
| | MEJ-CARR-CA1-CP002 | El cupón PROMO2026 sigue aplicado tras recargar | OK |
| | MEJ-CARR-CA1-CP003 | Un cliente no ve el carrito de otro; al volver, recupera el suyo | OK |
| MEJ-CARR-CA2 · Regresión: compra e inventario | MEJ-CARR-CA2-CP001 | Al completar la compra el carrito queda vacío y sigue vacío tras recargar | OK |
| | MEJ-CARR-CA2-CP002 | Un producto guardado en el carrito que el administrador inactiva se retira al recargar, y el sistema avisa | OK |

Entorno: backend de Express con la base Oracle simulada en memoria y frontend compilado (`vite build`) en Google Chrome controlado con Playwright. El aviso de stock del CP002 solo se ve en la versión compilada: en el servidor de desarrollo (`npm run dev`) no aparece por la doble ejecución de efectos de React en modo estricto, que existe únicamente en desarrollo.

Los casos funcionales MEJ-CARR-CA2-CP001 y MEJ-CARR-CA2-CP002 son de regresión: usan la compra del Sprint 3 y `sincronizarCarrito` (`Frontend/src/carrito.test.js`), que ahora también se aplica al recargar la página.

## Hallazgos

Sin hallazgos: pruebas unitarias de pantalla 4 OK, 0 NOK; pruebas automáticas 62 de 62 OK; pruebas funcionales 5 OK, 0 NOK.
