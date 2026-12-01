import { useCallback, useEffect, useRef, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import * as api from "./api";
import * as logicaCarrito from "./carrito";
import { borrarCarrito, cargarCarrito, guardarCarrito } from "./carritoGuardado";
import Inicio from "./paginas/Inicio";
import InicioUsuario from "./paginas/InicioUsuario";
import InicioAdmin from "./paginas/InicioAdmin";
import { decidirAcceso, obtenerUsuario } from "./sesion";
import Catalogo from "./paginas/Catalogo";
import GestionProductos from "./paginas/GestionProductos";
import RegistrarProducto from "./paginas/RegistrarProducto";
import EditarProducto from "./paginas/EditarProducto";
import InicioSesion from "./paginas/InicioSesion";
import RegistroCuenta from "./paginas/RegistroCuenta";
import AjustesCuenta from "./paginas/AjustesCuenta";
import Carrito from "./paginas/Carrito";
import HistorialPedidos from "./paginas/HistorialPedidos";
import RutaProtegida from "./componentes/RutaProtegida";
import BotonWhatsApp from "./componentes/BotonWhatsApp";
import { rutaConBotonWhatsApp } from "./whatsapp";

function RedireccionRutaInicio({ destinoCliente }) {
  const acceso = decidirAcceso(obtenerUsuario(), "cliente");
  if (acceso === "/InicioSesion") {
    return <Navigate to={acceso} replace />;
  }

  return (
    <Navigate
      to={acceso === "/Admin" ? "/Admin/Catalogo" : destinoCliente}
      replace
    />
  );
}

function obtenerIdClienteActual() {
  const usuario = obtenerUsuario();
  return String(usuario?.rol ?? "").toLowerCase() === "cliente"
    ? usuario.id ?? null
    : null;
}

function App() {
  const { pathname } = useLocation();
  const [carritoInicial] = useState(() => {
    const usuarioId = obtenerIdClienteActual();
    return { usuarioId, ...cargarCarrito(usuarioId) };
  });
  const [usuarioCarritoId, setUsuarioCarritoId] = useState(carritoInicial.usuarioId);
  // Sprint 4 · HE4-HU1: el botón de WhatsApp es solo del cliente con sesión iniciada y
  // aparece en las pantallas que muestra el Figma (inicio, catálogo y carrito).
  const mostrarBotonWhatsApp =
    rutaConBotonWhatsApp(pathname) && decidirAcceso(obtenerUsuario(), "cliente") === "permitir";

  // Los productos vienen de la base de datos Oracle a través del backend
  const [productos, setProductos] = useState([]);
  const [errorConexion, setErrorConexion] = useState("");
  const [carrito, setCarrito] = useState(carritoInicial.carrito);
  // El cupón se conserva junto al carrito de la cuenta para mantener el total al navegar o recargar.
  const [cuponCarrito, setCuponCarrito] = useState(carritoInicial.cupon);
  const carritoActual = useRef(carrito);
  const [catalogoCargado, setCatalogoCargado] = useState(false);

  const usuarioIdActual = obtenerIdClienteActual();
  if (usuarioIdActual !== usuarioCarritoId) {
    const guardado = cargarCarrito(usuarioIdActual);
    const carritoDeCuenta = catalogoCargado
      ? logicaCarrito.sincronizarCarrito(guardado.carrito, productos).carrito
      : guardado.carrito;
    setUsuarioCarritoId(usuarioIdActual);
    setCarrito(carritoDeCuenta);
    setCuponCarrito(guardado.cupon);
  }

  useEffect(() => {
    carritoActual.current = carrito;
  }, [carrito]);

  useEffect(() => {
    const usuarioId = obtenerIdClienteActual();
    if (usuarioId === null || usuarioId !== usuarioCarritoId) return;

    if (carrito.length === 0 && cuponCarrito === null) {
      borrarCarrito(usuarioId);
    } else {
      guardarCarrito(usuarioId, { carrito, cupon: cuponCarrito });
    }
  }, [carrito, cuponCarrito, pathname, usuarioCarritoId]);

  useEffect(() => {
    api.listarProductos().then((respuesta) => {
      if (respuesta.ok) {
        setCatalogoCargado(true);
        setProductos(respuesta.productos);
        setErrorConexion("");
        setCarrito((actual) =>
          logicaCarrito.sincronizarCarrito(actual, respuesta.productos).carrito,
        );
      } else {
        setErrorConexion(respuesta.mensaje ?? "No se pudo cargar el catálogo");
      }
    });
  }, []);

  // Sprint 3 · vuelve a pedir el catálogo al backend y pone el carrito al día con el
  // inventario real de Oracle (precios, stock y productos que ya no están disponibles).
  // Devuelve true si hubo que ajustar el carrito.
  const actualizarInventario = useCallback(async () => {
    const respuesta = await api.listarProductos();
    if (!respuesta.ok) {
      return false;
    }

    setProductos(respuesta.productos);
    setErrorConexion("");
    const { ajustado } = logicaCarrito.sincronizarCarrito(
      carritoActual.current,
      respuesta.productos,
    );
    setCarrito(
      (actual) => logicaCarrito.sincronizarCarrito(actual, respuesta.productos).carrito,
    );
    return ajustado;
  }, []);

  const reemplazarProducto = (actualizado) =>
    setProductos((actuales) =>
      actuales.map((producto) =>
        producto.id === actualizado.id ? actualizado : producto,
      ),
    );

  // HU1 · devuelve { ok, mensaje, errores }
  const agregarProducto = async (campos, archivo) => {
    const respuesta = await api.registrarProducto(campos, archivo);
    if (respuesta.ok) {
      setProductos((actuales) => [...actuales, respuesta.producto]);
    }
    return respuesta;
  };

  // HU2 · la foto nueva es opcional
  const editarProducto = async (id, campos, archivo) => {
    const respuesta = await api.modificarProducto(id, campos, archivo);
    if (respuesta.ok) {
      reemplazarProducto(respuesta.producto);
    }
    return respuesta;
  };

  // HU4 · estado "Activo" o "Inactivo"
  const cambiarEstadoProducto = async (id, estado) => {
    const respuesta = await api.cambiarEstadoProducto(id, estado);
    if (respuesta.ok) {
      reemplazarProducto(respuesta.producto);
    }
    return respuesta;
  };

  // Sprint 3 · HE3-HU2: las reglas del carrito están en carrito.js; App.jsx las conserva por cuenta.
  const agregarAlCarrito = (producto, cantidad = 1) => {
    setCarrito((actual) => logicaCarrito.agregarAlCarrito(actual, producto, cantidad));
  };

  const actualizarCantidadCarrito = (productoId, cantidad) => {
    setCarrito((actual) => logicaCarrito.actualizarCantidad(actual, productoId, cantidad));
  };

  const eliminarDelCarrito = (productoId) => {
    setCarrito((actual) => logicaCarrito.eliminarDelCarrito(actual, productoId));
  };

  // Sprint 3 · HE3-HU6: la compra ya quedó guardada en el backend. `inventario` es el stock
  // y estado reales que devolvió Oracle ([{ id, stock, estado }]); no se calcula aquí.
  const completarCompra = useCallback((inventario) => {
    setProductos((actuales) => logicaCarrito.aplicarInventario(actuales, inventario));
    setCarrito([]);
    setCuponCarrito(null);
    borrarCarrito(obtenerIdClienteActual());
  }, []);

  // Sprint 4 · HE4-HU4: "Volver a comprar" desde el historial. Consulta el pedido y el inventario
  // actual (Oracle), agrega al carrito solo lo que alcanza y devuelve { ok, aviso } o { ok:false, mensaje }.
  // La regla está en carrito.js (recomprarPedido).
  const recomprarPedido = useCallback(async (numeroPedido) => {
    const detalle = await api.consultarComprobante(numeroPedido);
    if (!detalle.ok) {
      return { ok: false, mensaje: detalle.mensaje };
    }

    const catalogo = await api.listarProductos();
    if (!catalogo.ok) {
      return { ok: false, mensaje: catalogo.mensaje ?? "No se pudo consultar el inventario" };
    }
    setProductos(catalogo.productos);
    setErrorConexion("");

    const resultado = logicaCarrito.recomprarPedido(
      carritoActual.current,
      detalle.comprobante.articulos,
      catalogo.productos,
    );
    carritoActual.current = resultado.carrito;
    setCarrito(resultado.carrito);
    return { ok: true, aviso: logicaCarrito.avisoRecompra(resultado) };
  }, []);

  const propiedadesCarrito = {
    carrito,
    actualizarCantidad: actualizarCantidadCarrito,
    eliminarProducto: eliminarDelCarrito,
    completarCompra,
    actualizarInventario,
    cupon: cuponCarrito,
    cambiarCupon: setCuponCarrito,
  };

  return (
    <>
      {errorConexion && (
        <p className="aviso-conexion" role="alert">
          {errorConexion}. Verifica que el backend esté encendido.
        </p>
      )}
      <Routes>
        <Route path="/" element={<Navigate to="/Inicio" replace />} />
        <Route path="/Inicio" element={<Inicio />} />
        <Route path="/InicioSesion" element={<InicioSesion />} />
        <Route path="/Registro" element={<RegistroCuenta />} />
        <Route
          path="/Usuario/Ajustes_cuenta"
          element={<RutaProtegida rol="cliente"><AjustesCuenta carrito={carrito} /></RutaProtegida>}
        />
        <Route
          path="/Admin/Ajustes_cuenta"
          element={<RutaProtegida rol="admin"><AjustesCuenta /></RutaProtegida>}
        />
        <Route
          path="/Usuario"
          element={<RutaProtegida rol="cliente"><InicioUsuario productos={productos} carrito={carrito} onAgregarCarrito={agregarAlCarrito} /></RutaProtegida>}
        />
        <Route
          path="/Admin"
          element={<RutaProtegida rol="admin"><InicioAdmin productos={productos} /></RutaProtegida>}
        />
        <Route
          path="/Inicio/Catalogo"
          element={<RedireccionRutaInicio destinoCliente="/Usuario/Catalogo" />}
        />
        <Route
          path="/Admin/Catalogo"
          element={
            <RutaProtegida rol="admin">
              <Catalogo
                productos={productos}
                carrito={carrito}
                agregarAlCarrito={agregarAlCarrito}
              />
            </RutaProtegida>
          }
        />
        <Route
          path="/Usuario/Catalogo"
          element={
            <RutaProtegida rol="cliente">
              <Catalogo
                productos={productos}
                carrito={carrito}
                agregarAlCarrito={agregarAlCarrito}
              />
            </RutaProtegida>
          }
        />
        <Route
          path="/Inicio/Carrito"
          element={<RedireccionRutaInicio destinoCliente="/Usuario/Carrito" />}
        />
        <Route
          path="/Usuario/Carrito"
          element={
            <RutaProtegida rol="cliente">
              <Carrito {...propiedadesCarrito} />
            </RutaProtegida>
          }
        />
        <Route
          path="/Usuario/Historial_Pedidos"
          element={<RutaProtegida rol="cliente"><HistorialPedidos recomprarPedido={recomprarPedido} /></RutaProtegida>}
        />
        <Route
          path="/Usuario/Catalogo/Historial_Pedidos"
          element={<RutaProtegida rol="cliente"><HistorialPedidos recomprarPedido={recomprarPedido} /></RutaProtegida>}
        />
        <Route
          path="/Admin/RegistrarProducto"
          element={
            <RutaProtegida rol="admin">
              <RegistrarProducto agregarProducto={agregarProducto} />
            </RutaProtegida>
          }
        />
        <Route
          path="/Admin/GestionProductos"
          element={
            <RutaProtegida rol="admin">
            <GestionProductos
              productos={productos}
              cambiarEstadoProducto={cambiarEstadoProducto}
            />
            </RutaProtegida>
          }
        />
        <Route
          path="/Admin/ModificarProducto/:id"
          element={
            <RutaProtegida rol="admin">
              <EditarProducto productos={productos} editarProducto={editarProducto} />
            </RutaProtegida>
          }
        />
        <Route
          path="/Admin/ModificarProducto"
          element={
            <RutaProtegida rol="admin">
              <EditarProducto productos={productos} editarProducto={editarProducto} />
            </RutaProtegida>
          }
        />
      </Routes>
      {mostrarBotonWhatsApp && <BotonWhatsApp />}
    </>
  );
}

export default App;