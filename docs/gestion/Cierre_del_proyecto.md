# Cierre del proyecto · Joyería y Perfumería Edén

Proyecto de Ingeniería de Software I · Universidad del Cauca.
Documento de cierre: 2 de diciembre de 2026.

## 1. Resumen

Se construyó una aplicación web de comercio electrónico para Joyería y Perfumería Edén (frontend en React con Vite, backend en Node.js y Express, base de datos Oracle, fotos en Oracle Cloud Object Storage). El trabajo se organizó con Scrum en cuatro sprints, uno por épica, y después de v1.3.0 se hizo una ronda de mejoras antes de la versión final v1.4.0.

| Sprint | Épica | Versión publicada | Fecha de entrega | Retraso frente al cronograma inicial |
|---|---|---|---:|---:|
| 1 | Épica 1 · Gestión de productos | v1.0.2 | 28/10/2026 | 36 días |
| 2 | Épica 2 · Gestión de usuarios | v1.1.1 | 18/11/2026 | 35 días |
| 3 | Épica 3 · Carrito de compras y pago | v1.2.0 | 24/11/2026 | 19 días |
| 4 | Épica 4 · Atención al cliente y soporte | v1.3.0 | 30/11/2026 | 4 días |

Cada sprint pasó por una versión de prueba (`-rc`) antes de la versión final, con el historial de versiones del repositorio como evidencia. El retraso bajó en cada sprint: de 36 días en el primero a 4 en el último.

## 2. Resultados de las pruebas

Todas las pruebas funcionales se documentan en `docs/pruebas/`, con su Excel de casos y su Word de evidencias en Google Drive. La regla del equipo fue repetir solo los casos NOK en la segunda iteración.

| Sprint | Casos funcionales | Resultado de la Iteración 1 | Resultado de la Iteración 2 |
|---|---:|---|---|
| 1 | 42 | 40 OK, 2 NOK (95,2 %) | 2 repetidos, 2 OK |
| 2 | 102 | 77 OK, 25 NOK | 25 repetidos, 24 OK y 1 NOK aceptado como problema conocido (H-03): 101 de 102 (99,0 %) |
| 3 | 48 | 43 OK, 5 NOK (90 %) | 6 repetidos, 6 OK |
| 4 | 27 | 25 OK, 2 NOK | 2 repetidos, 2 OK |

Las pruebas unitarias de caja negra se ejecutaron por épica. En el Sprint 1 se detectaron 2 defectos (precio con formato inválido y números hexadecimales) que se corrigieron en la Iteración 2. En el Sprint 3, la Iteración 1 dio 18 OK y 2 NOK sobre 20 casos, y la Iteración 2 dio 31 de 31 OK con el banco ampliado. En el Sprint 4 los 23 casos pasaron.

Además, el proyecto tiene pruebas automáticas con `node --test`: **185 en el Backend y 64 en el Frontend**. Usan una base Oracle simulada en memoria, así que no reemplazan una prueba contra el Oracle real.

## 3. Mejoras posteriores a v1.3.0

Al probar la página corriendo después de cerrar el Sprint 4 se encontró que **el carrito se perdía al recargar la página**. Se corrigió guardándolo por cuenta en el navegador (PR #76) y se agregó la sección «Los más vendidos» del inicio (PR #77). Cada mejora tiene sus pruebas unitarias y funcionales, documentadas en:

- [Carrito_Persistente.md](../pruebas/Mejoras-Post-v1.3.0/Carrito_Persistente.md)
- [Mas_Vendidos.md](../pruebas/Mejoras-Post-v1.3.0/Mas_Vendidos.md)

La versión v1.3.0 se dejó publicada tal cual, con su defecto, y las mejoras salen juntas en la versión final **v1.4.0**. Así el historial muestra qué se encontró y cuándo se corrigió.

## 4. Gestión de riesgos

La matriz de riesgos (`docs/gestion/Matriz_De_Riesgos_Proyecto_Joyería_Perfumería_Eden.xlsx`) define 12 riesgos con su plan de acción. El factor es probabilidad por impacto, según la escala de la matriz. El estado es el que quedó anotado en la hoja de seguimiento.

| Código | Riesgo | Probabilidad | Impacto | Factor | Respuesta | Responsable | Estado en la matriz |
|---|---|---|---|---:|---|---|---|
| R-01 | Baja o falta de disponibilidad del administrador | Moderada | Alto | 0,35 | Mitigar | Analista | En proceso |
| R-02 | Cambios de alcance a mitad del proyecto | Moderada | Alto | 0,35 | Mitigar | Analista | En proceso |
| R-03 | Estimación inadecuada del tiempo por tarea | Alta | Moderado | 0,28 | Mitigar | Analista | En proceso |
| R-04 | Controles de calidad y documentación insuficientes | Moderada | Moderado | 0,20 | Evitar | Tester | En proceso |
| R-05 | Incompatibilidad tecnológica | Baja | Moderado | 0,12 | Evitar | Desarrollador | Cerrado (30/09/2026) |
| R-06 | Pérdida del código o de la información | Muy baja | Muy alto | 0,09 | Transferencia | Desarrollador | Cerrado (30/09/2026) |
| R-07 | Criterios de aceptación no definidos | Baja | Moderado | 0,12 | Evitar | Analista | Cerrado (30/09/2026) |
| R-08 | Integración, validación y cobertura funcional deficientes | Moderada | Alto | 0,35 | Mitigar | Tester | En proceso |
| R-09 | Retraso en el pago al proveedor de herramientas | Baja | Moderado | 0,12 | Evitar | Desarrollador | Cerrado (30/09/2026) |
| R-10 | Incumplimiento de responsabilidades del equipo | Moderada | Alto | 0,35 | Mitigar | Tester | En proceso |
| R-11 | Comunicación deficiente entre el equipo y el cliente | Baja | Alto | 0,21 | Mitigar | Analista | En proceso |
| R-12 | Cambios en el personal o la administración de la organización | Muy baja | Alto | 0,07 | Mitigar | Analista | Abierto |

La hoja de seguimiento no se actualizó después del 30/10/2026, por lo que los estados «En proceso» y «Abierto» no son un cierre formal de esos riesgos.

### Lo que mostró el proyecto

- **R-03 (estimación del tiempo).** Fue el riesgo con probabilidad más alta y se cumplió: los cuatro sprints se entregaron con retraso (36, 35, 19 y 4 días). El planning poker y la división en historias más pequeñas ayudaron: el retraso bajó en cada sprint.
- **R-04 (controles de calidad).** El plan era no dar una tarea por terminada sin revisión. En la práctica hubo dos iteraciones de pruebas por sprint, con una versión de prueba (`-rc`) congelada antes de cada release, y toda la evidencia quedó documentada.
- **R-08 (validación e integración).** Fue donde aparecieron los defectos: validaciones de precio y stock en el Sprint 1, los mensajes y avisos del Sprint 3 y la pérdida del carrito al recargar, que apareció después de v1.3.0. Las pruebas de cada iteración los detectaron, salvo el del carrito, que solo se vio al usar la página corriendo.

## 5. Retrospectiva

### Lo que salió bien

- Los cuatro sprints terminaron con versión publicada y pruebas documentadas, con evidencias enlazadas desde el repositorio.
- Repetir solo los casos NOK ahorró trabajo y dejó claro qué se corrigió y cuándo.
- Separar las pruebas unitarias de las funcionales, y que las hicieran personas distintas, permitió detectar defectos diferentes.
- La integración de cada historia en una rama propia con Pull Request mantuvo `main` ordenado y deja ver quién trabajó en qué.
- Las pruebas automáticas (185 en el Backend y 64 en el Frontend) permitieron cambiar código sin romper lo anterior.

### Lo que no salió bien

- **Retrasos en los sprints.** Los dos primeros acumularon más de un mes de retraso frente al cronograma inicial, lo que confirma el riesgo de estimación (R-03).
- **El carrito se perdía al recargar.** Es una falla que las historias de usuario no contemplaban y que no apareció en ningún caso de prueba; se vio solo al usar la página. Salió publicada en v1.3.0.
- **Pruebas contra Oracle simulado.** Las pruebas automáticas no usan el Oracle real, así que un cambio en las consultas SQL puede no detectarse hasta correr el sistema completo.
- **Documentación del Sprint 1 perdida en `main`.** Los documentos de pruebas del Sprint 1 se borraron de `main` el 30/10/2026 durante una reorganización y hubo que rescatarlos de las versiones v1.0.1 y v1.0.2.
- **Seguimiento de riesgos.** La matriz quedó sin actualizar después de octubre.
- **Documentos sin nombre uniforme.** Los nombres de los `.md` de pruebas cambiaron de un sprint a otro y se unificaron al final.

### Qué haríamos distinto

- Estimar con holgura y revisar el cronograma al cierre de cada sprint, no solo al final.
- Hacer una prueba de recorrido completo de la página (iniciar sesión, comprar, recargar, volver) antes de cada release, además de los casos de las historias.
- Probar al menos los flujos principales contra la base Oracle real y no solo contra la simulada.
- Fijar desde el inicio la convención de nombres de los documentos de pruebas y no borrar documentos de `main` sin copia.
- Actualizar la matriz de riesgos al cerrar cada sprint.

## 6. Estado final

| Elemento | Estado |
|---|---|
| Versión final | v1.4.0 (incluye carrito persistente y «Los más vendidos») |
| Versión anterior | v1.3.0, conservada para mostrar el historial |
| Pruebas automáticas | 185 en el Backend y 64 en el Frontend, todas OK |
| Documentación | `README.md` de la raíz, del Backend y del Frontend; `docs/pruebas/` con las pruebas de los cuatro sprints y de las mejoras; `docs/gestion/` con backlog, historias, matriz de riesgos y story mapping |
| Problema conocido | H-03 (Sprint 2): caso HU4-CA5-CP003, relacionado con los espacios en el correo; queda documentado en `docs/pruebas/Sprint2-Funcionales/Observaciones_Implementacion_Sprint2_HE2.md` |
