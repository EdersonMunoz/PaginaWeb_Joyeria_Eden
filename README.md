# 💎 Joyería y Perfumería Edén — Sitio Web Oficial

Bienvenidos al repositorio de **Joyería y Perfumería Edén**, el espacio digital diseñado para ofrecer una experiencia elegante, intuitiva y segura en la adquisición de piezas únicas de joyería.

## 🌟 Características Principales

* **Catálogo interactivo:** Navegación, búsqueda y filtros por categoría y precio.
* **Los más vendidos:** El inicio muestra los 3 productos que más se han vendido, calculados con los pedidos pagados.
* **Carrito de compras:** Gestión de productos, cupón de descuento y cálculo de montos. El carrito se conserva al recargar la página, por cuenta.
* **Compra y comprobante:** Pago con validación en el servidor y comprobante descargable.
* **Historial de pedidos:** El cliente consulta sus pedidos, ve el detalle de cada uno y puede volver a comprar.
* **Gestión de usuarios:** Registro, inicio de sesión y ajustes de cuenta, con interfaces separadas para cliente y administrador.
* **Gestión de productos:** Registro, modificación, activación e inactivación de productos por parte del administrador.
* **Atención al cliente:** Botón de WhatsApp para hablar con un asesor.
* **Diseño Responsive:** Optimizado para dispositivos móviles, tablets y escritorio.

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React 19 + Vite + React Router
* **Backend:** Node.js + Express
* **Base de Datos:** Oracle Database (fotos de productos en Oracle Cloud Object Storage)
* **Pruebas:** `node --test` (Backend y Frontend)

## ⚙️ Funcionalidades del sistema

**Cuentas (Épica 2)**
- Registrar cuenta, iniciar sesión y cerrar sesión
- Modificar los datos de la cuenta y desactivarla
- Interfaz para cliente e interfaz para administrador

**Productos (Épica 1)**
- Registrar, modificar, activar e inactivar productos (administrador)
- Consultar el catálogo con búsqueda y filtros

**Compras (Épica 3)**
- Añadir productos al carrito, cambiar cantidades y aplicar un cupón
- Procesar la compra y consultar el comprobante

**Atención al cliente (Épica 4)**
- Botón de WhatsApp para comunicarse con un asesor
- Historial de pedidos, detalle de un pedido y «Volver a comprar»

## 🚀 Instalación, configuración y ejecución

Requisitos: Node.js 20 o superior y una base de datos Oracle (la compartida de Oracle Cloud o una local en Docker).

**1. Base de datos**

- Base nueva y vacía (Oracle local): ejecutar en SQL Developer, como el usuario `eden` y con F5,
  `Backend/db/01_tablas.sql`, `Backend/db/02_datos.sql`, `Backend/db/06_migracion_sprint3_compras.sql` y
  `Backend/db/07_migracion_cupones.sql` (en ese orden).
- Base que ya tiene datos (la de la nube): **solo** las migraciones `06_migracion_sprint3_compras.sql` y
  `07_migracion_cupones.sql`. No borran nada. ⚠️ No ejecutar `01_tablas.sql` ahí: ese script borra las tablas.

**2. Backend** (puerto 3001)

```powershell
cd Backend
npm install
copy .env.ejemplo .env     # y completar los datos de la base (el .env nunca se sube a GitHub)
npm start
```

**3. Frontend** (puerto 5173)

```powershell
cd Frontend
npm install
copy .env.example .env     # número de WhatsApp del asesor (VITE_WHATSAPP_NUMERO); el .env no se sube a GitHub
npm run dev
```

Para probar la versión compilada: `npm run build` y `npm run preview` (puerto 4173).

**4. Pruebas**

```powershell
cd Backend;  npm test          # 185 pruebas, no necesitan Oracle
cd Frontend; npm test          # 64 pruebas
cd Frontend; npm run lint; npm run build
```

Las pruebas del Backend usan un Oracle simulado en memoria; no reemplazan una prueba contra el Oracle real (`npm run prueba:oracle`).

Más detalle en [`Backend/README.md`](Backend/README.md).

## 🛒 Sprint 3 · Carrito, compra y comprobante

Flujo: **Catálogo → Carrito → Procesar compra → Actualizar inventario → Registrar pedido → Comprobante.**

- El carrito se arma en la página; al pulsar **Pagar** el backend valida todo contra Oracle.
- Precios, descuento (cupón `PROMO2026`, 5 %), total, número de pedido y fecha los calcula el servidor.
- La compra se guarda en una sola transacción (pedido + detalle + inventario): o queda todo o no queda nada.
- El comprobante se muestra y se descarga (SVG) con los datos guardados en la base.
- La compra requiere una sesión iniciada y queda asociada a la cuenta autenticada.

## 💬 Sprint 4 · Atención al cliente

- **WhatsApp:** botón flotante en Inicio, Catálogo y Carrito que abre el chat con el asesor (número y mensaje en el `.env` del Frontend).
- **Historial de pedidos:** lista los pedidos de la cuenta, del más reciente al más antiguo, con el botón «Ver más detalles».
- **Detalle del pedido:** recibo con productos, precios de la compra, descuento, método de pago y descarga.
- **Volver a comprar:** agrega al carrito los productos del pedido que aún tienen stock y están activos, y avisa de los que no.

## 🔧 Mejoras posteriores a la versión 1.3.0

Defectos y ajustes que se encontraron después del Sprint 4 y que no pertenecen a ninguna historia de usuario:

- **Carrito persistente:** el carrito y el cupón se guardaban solo en memoria y se perdían al recargar. Ahora se guardan en el navegador, por cuenta de cliente.
- **Los más vendidos del inicio:** la sección mostraba productos fijos. Ahora consulta `GET /api/productos/mas-vendidos` y muestra los 3 productos con más unidades vendidas en pedidos pagados. El botón «+» de la tarjeta agrega al carrito (cliente), abre el detalle (visitante) o no hace nada (administrador).

Sus pruebas están en [`docs/pruebas/Mejoras-Post-v1.3.0`](docs/pruebas/Mejoras-Post-v1.3.0).

## 📚 Documentación

| Carpeta | Contenido |
|---|---|
| [`docs/gestion`](docs/gestion) | Backlog, historias de usuario por épica, story mapping, planning poker, matriz de riesgos y el [documento de cierre del proyecto](docs/gestion/Cierre_del_proyecto.md) |
| [`docs/procesos`](docs/procesos) | Procesos del negocio |
| [`docs/figmas`](docs/figmas) | Prototipos de pantalla por sprint (`sprint1` a `sprint4`) |
| [`docs/pruebas`](docs/pruebas) | Pruebas unitarias y funcionales de cada sprint (`Sprint1-…` a `Sprint4-…`), pruebas de seguridad del Sprint 2 y de las mejoras posteriores |

## 👥 Equipo de desarrollo

| Integrante | Rol |
|---|---|
| Luis Fernando Becerra Fernández | Analista y Diseñador |
| Luis Miguel Solis Bolaños | Desarrollador |
| José David Gómez Cifuentes | Desarrollador |
| Ederson Muñoz Caicedo | Tester |
