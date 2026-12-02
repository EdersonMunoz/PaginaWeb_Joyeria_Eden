# Pruebas unitarias · Épica 1 · Sprint 1

## Alcance

La tabla de casos de pantalla contiene 20 pruebas unitarias de caja negra (HE1-S1-PU001–PU020) para la Épica 1 (Sprint 1): registrar producto (HE1-HU1), modificar producto (HE1-HU2), consultar el catálogo (HE1-HU3) e inactivar y activar productos (HE1-HU4). Son validaciones de desarrollador, con particiones de equivalencia y valores límite, agrupadas así:

| Grupo | Qué valida |
|---|---|
| Campos obligatorios vacíos | Nombre, descripción, foto y stock vacíos o solo con espacios |
| Valores numéricos | Precio y stock con letras, negativos, decimales, puntos mal ubicados y hexadecimales |
| Longitud y valores especiales | Nombre de más de 120 caracteres y precio hexadecimal al modificar |
| Foto del producto | Un archivo que no es imagen |
| Reglas del negocio | Referencia repetida, stock 0 deja el producto Inactivo y no se activa sin unidades |
| Catálogo | Búsqueda por palabra |

## Documentos

Los Excel con los casos y las evidencias están en Google Drive:

- [Excel · Iteración 1](https://docs.google.com/spreadsheets/d/12ECR2rfNEmQG-W-KHM6AiTndOiN1i59ScnsuNAT4rN8/edit?usp=sharing)
- [Excel · Iteraciones 1 y 2](https://docs.google.com/spreadsheets/d/1-_bF88lG__gBMIMeULxHh8IwR98VLlv_mhet9fajpSA/edit?usp=sharing)

## Cómo ejecutar

Las pruebas automáticas del Sprint 1 están en `Backend/pruebas/HE1-S1.test.js` y se ejecutan con:

```bash
cd Backend
npm test
```

Usan una base de datos Oracle simulada en memoria; no reemplazan una prueba contra el Oracle real.

## Estado

| Iteración | Fecha | Casos | Resultado | Motivo |
|---|---|---|---|---|
| 1 | 26/10/2026 | 20 (PU001–PU020) | 15 OK, 5 NOK | Primera ejecución. Detectó 2 defectos (D-01 y D-02). |
| 2 | 27/10/2026 | 20 (PU001–PU020) | 20 OK, 0 NOK | Repetición con los 2 defectos corregidos. |

## Defectos de la Iteración 1 (corregidos)

| ID | Severidad | Defecto | Casos que lo detectan |
|---|---|---|---|
| D-01 | Alta | El precio con decimales o con puntos mal ubicados se aceptaba y se guardaba con otro valor (por ejemplo, 1500.50 se guardaba como $150.050). Ahora solo se acepta `$1.500.000` o `1500000`, en el backend y en los formularios. | PU008, PU009, PU010 |
| D-02 | Media | Los números hexadecimales se aceptaban: el stock `0x10` se guardaba como 16 y, al modificar, el precio `0x10` como $16. Ahora el stock y el precio solo aceptan dígitos, en el backend y en los formularios. | PU013, PU015 |

Verificados en la Iteración 2: los casos PU008, PU009, PU010, PU013 y PU015 pasaron a OK.
