# Pruebas funcionales · Sprint 4 · Iteración 2 (v1.3.0-rc.2)

Proyecto: Joyería y Perfumería Edén · Épica 4: Atención al cliente y soporte.

## Documentos

- [Casos de pruebas funcionales (Excel)](https://docs.google.com/spreadsheets/d/1STB6RvaVVdXG0f_V77MByfT2p3TL2fcDznJn1-bR3kI/edit?usp=sharing)
- [Evidencias de pruebas funcionales (Word)](https://docs.google.com/document/d/1pnmJoud40GV0VmKyggDL9KaJ0Q6E6BMykvhClkHxbIw/edit?usp=sharing)

## Resultado

Se repitieron 2 casos de prueba en 1 escenario sobre la versión v1.3.0-rc.2, que incluye la corrección de D-01: **2 aprobados (100 %) y 0 NOK**.

| Historia | Escenario | Casos repetidos | Aprobados | NOK |
|----------|-----------|----------------:|----------:|----:|
| HU1 WhatsApp | CA4 | 2 (CP001, CP003) | 2 | 0 |
| **Total** | | **2** | **2** | **0** |

## Hallazgos

| ID | Criticidad | Descripción | Casos | Estado |
|----|-----------|-------------|-------|--------|
| D-01 | Media | El botón flotante de WhatsApp quedaba detrás del comprobante de compra: se veía difuminado y no se podía presionar mientras el comprobante estaba abierto. Corregido en el PR #73. | HE4-HU1-CA4-CP001, CP003 | Corregido |

D-02 y D-03 se aceptaron en la iteración 1 y no se repiten.

## Siguiente paso

Con las pruebas funcionales de la Épica 4 cerradas, se publica la versión v1.3.0.
