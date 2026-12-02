# Frontend · Joyería y Perfumería EDEN

Aplicación web hecha con **React 19**, **Vite** y **React Router**. Habla con el backend (`../Backend`) en `http://localhost:3001`.

## Cómo ejecutarlo

```powershell
cd Frontend
npm install
npm run dev        # http://localhost:5173
```

El backend debe estar encendido (ver [`../Backend/README.md`](../Backend/README.md)). Si no responde, la página muestra un aviso rojo abajo.

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve esa versión en `http://localhost:4173` |
| `npm run lint` | Revisa el código con ESLint |
| `npm test` | Pruebas automáticas (`node --test`), 64 pruebas |

## Variables de entorno (opcionales)

Copiar `.env.example` como `.env` y ajustar:

| Variable | Qué hace |
|---|---|
| `VITE_API_URL` | Dirección del backend. Por defecto `http://localhost:3001` |
| `VITE_WHATSAPP_NUMERO` | Número del asesor para el botón de WhatsApp: código de país + número, solo dígitos (Colombia: `573001234567`) |
| `VITE_WHATSAPP_MENSAJE` | Mensaje que aparece escrito al abrir el chat |

## Estructura

```
src/
├── App.jsx                 rutas y estado general (productos, carrito, sesión)
├── main.jsx                punto de entrada
├── api.js                  llamadas al backend
├── paginas/                una pantalla por archivo (Inicio, Catálogo, Carrito, Comprobante,
│                           Historial de pedidos, Ajustes de cuenta, gestión de productos...)
├── componentes/            piezas reutilizables (encabezado, tarjetas, formularios, botón de WhatsApp...)
├── carrito.js              reglas del carrito: cantidades, límite por stock, totales y descuento
├── carritoGuardado.js      guarda y recupera el carrito y el cupón por cuenta
├── historial.js            formato de fechas, rutas y recompra de pedidos
├── productosMasVendidos.js formato del precio y acción de cada tarjeta de «Los más vendidos»
├── sesion.js               usuario y token de sesión, y qué rol puede entrar a cada ruta
├── validacionesCuenta.js   validaciones de los formularios de cuenta
├── whatsapp.js             enlace y pantallas del botón de WhatsApp
└── *.test.js               pruebas automáticas, junto al archivo que prueban
```

## Rutas

| Ruta | Quién | Pantalla |
|---|---|---|
| `/Inicio`, `/Inicio/Catalogo`, `/Inicio/Carrito` | Visitante | Inicio, catálogo y carrito sin sesión |
| `/InicioSesion`, `/Registro` | Visitante | Inicio de sesión y registro |
| `/Usuario`, `/Usuario/Catalogo`, `/Usuario/Carrito` | Cliente | Inicio, catálogo y carrito |
| `/Usuario/Historial_Pedidos` | Cliente | Historial y detalle de pedidos |
| `/Usuario/Ajustes_cuenta`, `/Admin/Ajustes_cuenta` | Cliente y administrador | Ajustes de la cuenta |
| `/Admin`, `/Admin/Catalogo` | Administrador | Inicio y catálogo |
| `/Admin/GestionProductos`, `/Admin/RegistrarProducto`, `/Admin/ModificarProducto/:id` | Administrador | Gestión de productos |

Las rutas protegidas redirigen al inicio de sesión si no hay sesión o si el rol no corresponde.

## Cómo se comporta

- **Carrito persistente:** el carrito y el cupón aplicado se guardan en el navegador (`localStorage`, clave `eden.carrito.<id de la cuenta>`). Cada cuenta de cliente tiene el suyo, se recupera al recargar o volver a entrar, y se borra al completar la compra. El administrador no tiene carrito. Si lo guardado está dañado, se ignora y el carrito queda vacío.
- **Los más vendidos:** el inicio consulta `GET /api/productos/mas-vendidos`. El cliente agrega una unidad con el botón «+», el visitante abre el detalle del producto y el administrador no puede comprar. Si la consulta falla, avisa «No pudimos cargar los más vendidos.»
- **Compra:** el navegador solo envía qué productos y cuántos; el servidor calcula los precios, el descuento y el total.
- **Fotos:** vienen directo del bucket de Oracle Cloud; el frontend solo recibe la URL.
