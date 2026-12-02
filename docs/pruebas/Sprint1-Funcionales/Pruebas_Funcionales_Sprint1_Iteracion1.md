# Pruebas funcionales · Sprint 1 · Iteración 1

Proyecto: Joyería y Perfumería Edén · Épica 1: Gestión de productos.

Ejecutadas entre el 21 y el 24 de octubre de 2026.

## Documentos

- [Casos de pruebas funcionales (Excel)](https://docs.google.com/spreadsheets/d/19ilI1lixIvIIY6kfzKJ_l_Va_35WmJV4WML2Hl0eYdY/edit?usp=sharing)
- [Evidencias de pruebas funcionales (Word)](https://docs.google.com/document/d/12hb8Kk-OK1M0cp9BbgRdgPa0fRfc543gjOTwCAme77s/edit?usp=sharing)

## Resultado

Se ejecutaron 4 historias de usuario (HU1 a HU4) y 42 casos de prueba. 40 casos pasaron funcionalmente y 2 fueron NOK, ambos de HU4.

| Historia | Casos | Aprobados | NOK | % aprobación |
|---|---:|---:|---:|---:|
| HU1 Registrar producto | 9 | 9 | 0 | 100 % |
| HU2 Modificar producto | 9 | 9 | 0 | 100 % |
| HU3 Catálogo | 15 | 15 | 0 | 100 % |
| HU4 Activar e inactivar | 9 | 7 | 2 | 77,8 % |
| **Total** | **42** | **40** | **2** | **95,2 %** |

## Nota sobre la numeración de las historias

En los Excel de esta épica el catálogo aparece como una sola historia (HU3) y la de inactivar y activar productos como HE1-HU4. En las especificaciones finales (`docs/gestion/Historias_De_Usuario Epica 1.xlsx`) el catálogo tiene dos historias, HE1-HU3 para el cliente y HE1-HU4 para el administrador, y la de inactivar y activar productos es HE1-HU5 (HE1-HU5-CA005). Los resultados no cambian; solo cambia la numeración.

## Hallazgos

Están detallados en la hoja "Reporte" del Excel.

| Caso | Criticidad | Hallazgo | Veredicto |
|---|---|---|---|
| HE1-HU4-CA1-CP001 | Baja | El mensaje de inactivación no coincide con el del prototipo: dice «El producto se inactivó correctamente» y debía decir «El producto fue removido del catálogo correctamente». | NOK |
| HE1-HU4-CA2-CP001 | Baja | El mensaje de activación no coincide con el del prototipo: dice «Producto activado correctamente» y debía decir «El producto fue publicado en el catálogo correctamente». | NOK |
| HE1-HU1-CA1-CP002 | Alta | El mensaje de referencia duplicada es correcto; se sugiere darle más contexto al usuario. | Aprobado con observaciones |
| HE1-HU1-CA2-CP003 | Alta | El control «Add photo» no está marcado visualmente como obligatorio; se sugiere indicarlo. | Aprobado con observaciones |
| HE1-HU1-CA1-CP003 | Alta | El mensaje no indica qué formatos de imagen se aceptan; se sugiere informarlos. | Aprobado con observaciones |

## Iteración 2

Se repiten los 2 casos NOK de HU4. Ver [Pruebas_Funcionales_Sprint1_Iteracion2.md](Pruebas_Funcionales_Sprint1_Iteracion2.md).
