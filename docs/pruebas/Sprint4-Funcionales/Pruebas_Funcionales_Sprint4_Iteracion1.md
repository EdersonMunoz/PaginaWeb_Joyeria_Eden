# Pruebas funcionales · Sprint 4 · Iteración 1 (v1.3.0-rc.1)

Proyecto: Joyería y Perfumería Edén · Épica 4: Atención al cliente y soporte.

## Documentos

- [Casos de pruebas funcionales (Excel)](https://docs.google.com/spreadsheets/d/1zoppL-o3uJ6W7FVC3JSjJt7YGmgFXGhQMmJENDI2pzU/edit?usp=sharing)
- [Evidencias de pruebas funcionales (Word)](https://docs.google.com/document/d/1lYIo84tz43hXjLQYdLSbo0JpbjR0qNbdHNko_CQm_1w/edit?usp=sharing)

## Resultado

Se ejecutaron 4 historias de usuario (HU1 a HU4), 9 escenarios y 27 casos de prueba. 25 casos pasaron funcionalmente y 2 fueron NOK (HE4-HU1-CA4-CP001 y HE4-HU1-CA4-CP003). HU2, HU3 y HU4 pasaron completas.

## Hallazgos

Se registraron 3 hallazgos. Están detallados en la hoja "Reporte Total" del Excel.

| ID | Tipo | Criticidad | Descripción | Estado |
|----|------|-----------|-------------|--------|
| D-01 | Defecto | Media | El botón flotante de WhatsApp queda detrás del comprobante de compra: se ve difuminado y no se puede presionar mientras el comprobante está abierto; solo funciona después de cerrarlo. | Abierto |
| D-02 | Diferencia de presentación | Baja | En la vista inicial del carrito vacío, sin desplazarse, el botón de WhatsApp queda sobre el ícono de editar «Dirección de envío»; al hacer scroll el ícono queda accesible. | Aceptado |
| D-03 | Diferencia con la historia | Baja | «Volver a comprar» está en cada fila del historial y no en el detalle del pedido, como indica la historia; coincide con el Figma del Sprint 4. | Aceptado |

## Iteración 2

Hay 2 casos NOK por el defecto D-01. Se corrige el botón (subir su capa por encima del comprobante) y se repiten en la iteración 2 los casos HE4-HU1-CA4-CP001 y HE4-HU1-CA4-CP003 (v1.3.0-rc.2). D-02 y D-03 se aceptan y no requieren cambios; para D-03 se ajusta el texto de la historia HE4-HU4-CA004.
