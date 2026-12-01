import Encabezado from "../componentes/Encabezado";
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DetalleProducto from "../componentes/DetalleProducto";
import { listarMasVendidos } from "../api";
import {
  accionTarjetaMasVendida,
  formatearPrecioMasVendido,
} from "../productosMasVendidos";
import "./Inicio.css";
import "../componentes/EncabezadoFigma.css";
import "./InicioFigma.css";

import fondoMenu from "../assets/fondoMenu.png";
import ListaProductos from "../componentes/ListaProductos";
import iconoMas from "../assets/iconossvg/iconMas.svg";
import iconoCorazon from "../assets/iconossvg/iconocorazon2.svg";

const normalizarTexto = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();

const productosDestacados = [
  {
    nombre: "Anillo Oro 18k",
    imagen: "/productos/AnilloOro.jpeg",
    descripcion: "Anillo de oro de 18 quilates",
  },
  {
    nombre: "Pendientes Flora Celeste",
    imagen: "/productos/PendientesCelestes.jpg",
    descripcion: "Pendientes Flora Celeste",
  },
  {
    nombre: "Collar Lumière",
    imagen: "/productos/CollarAmatista.jpg",
    descripcion: "Collar Lumière de Amethyste",
  },
];

function Inicio({
  administrador = false,
  usuario = false,
  productos = [],
  carrito = [],
  onAgregarCarrito,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const mensajeCuentaDesactivada = location.state?.varianteMensaje === "cuenta-desactivada";
  const [busquedaAbierta, setBusquedaAbierta] = useState(false);
  const [consulta, setConsulta] = useState("");
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [productosMasVendidos, setProductosMasVendidos] = useState([]);
  const [errorMasVendidos, setErrorMasVendidos] = useState("");
  const sesionIniciada = administrador || usuario;
  const cerrarBusqueda = useCallback(() => {
    setBusquedaAbierta(false);
    setConsulta("");
  }, []);
  const consultaNormalizada = normalizarTexto(consulta.trim());
  const resultadosBusqueda = consultaNormalizada
    ? productos.filter(
        (producto) =>
          producto.estado !== "Inactivo" &&
          normalizarTexto(
            `${producto.nombre} ${producto.categoria} ${producto.descripcion} ${producto.ref}`,
          ).includes(consultaNormalizada),
      )
    : [];
  const cantidadEnCarrito = carrito.reduce(
    (total, item) => total + item.cantidad,
    0,
  );
  const accionMasVendida = accionTarjetaMasVendida({
    administrador,
    usuario,
    onAgregarCarrito,
  });

  useEffect(() => {
    let vigente = true;
    listarMasVendidos()
      .then((respuesta) => {
        if (!vigente) return;
        if (respuesta.ok) {
          setProductosMasVendidos(respuesta.productos ?? []);
        } else {
          setProductosMasVendidos([]);
          setErrorMasVendidos("No pudimos cargar los más vendidos.");
        }
      })
      .catch(() => {
        if (!vigente) return;
        setProductosMasVendidos([]);
        setErrorMasVendidos("No pudimos cargar los más vendidos.");
      });

    return () => {
      vigente = false;
    };
  }, []);

  useEffect(() => {
    if (!location.state?.mensaje) return undefined;
    const temporizador = window.setTimeout(() => {
      navigate(location.pathname, { replace: true, state: null });
    }, 3000);
    return () => window.clearTimeout(temporizador);
  }, [location.pathname, location.state?.mensaje, navigate]);

  useEffect(() => {
    if (!productoSeleccionado) {
      return undefined;
    }

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [productoSeleccionado]);

  const manejarAccionMasVendido = (producto) => {
    if (accionMasVendida === "agregar") {
      onAgregarCarrito(producto, 1);
    } else if (accionMasVendida === "detalle") {
      setProductoSeleccionado(producto);
    }
  };

  return (
    <main
      className={[
        "pagina-inicio",
        "pagina-inicio-figma",
        administrador && "pagina-inicio-admin",
        usuario && "pagina-inicio-usuario",
        !administrador && !usuario && "pagina-inicio-visitante",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {location.state?.mensaje && (
      <p
        className={`inicio-mensaje-cuenta${mensajeCuentaDesactivada ? " inicio-mensaje-cuenta--desactivada" : ""}`}
        role="status"
      >
        {mensajeCuentaDesactivada && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        )}
          {location.state.mensaje}
        </p>
      )}
      <Encabezado
        carritoCantidad={cantidadEnCarrito}
        busquedaAbierta={busquedaAbierta}
        consulta={consulta}
        contenidoBusqueda={
          consultaNormalizada ? (
            <section aria-labelledby="inicio-resultados-busqueda-titulo">
              <h2
                id="inicio-resultados-busqueda-titulo"
                className="catalogo-titulo-busqueda"
              >
                Resultados de búsqueda
              </h2>
              {resultadosBusqueda.length ? (
                <ListaProductos
                  productos={resultadosBusqueda}
                  onSeleccionarProducto={setProductoSeleccionado}
                  soloLectura={administrador}
                />
              ) : (
                <p className="catalogo-busqueda-vacia">
                  No encontramos productos para “{consulta.trim()}”.
                </p>
              )}
            </section>
          ) : null
        }
        onCambiarConsulta={setConsulta}
        onCerrarBusqueda={cerrarBusqueda}
        administrador={administrador}
        sesionIniciada={sesionIniciada}
        mostrarLogin={!sesionIniciada}
        ocultarTendencias
        menuDeshabilitado={!sesionIniciada}
        onAbrirBusqueda={sesionIniciada ? () => setBusquedaAbierta(true) : undefined}
      />

      <section className="inicio-principal" aria-labelledby="inicio-titulo">
        <div
          className="inicio-portada"
          style={{ backgroundImage: `url("${fondoMenu}")` }}
        >
          <div className="inicio-portada-contenido">
            <p>Joyería y Perfumería</p>
            <h1 id="inicio-titulo">EDEN</h1>
          </div>
        </div>

        <div className="inicio-destacados" aria-label="Productos destacados">
          {productosDestacados.map((producto) => (
            <div
              className="inicio-tarjeta-destacada"
              key={producto.nombre}
            >
              <img src={producto.imagen} alt={producto.descripcion} />
            </div>
          ))}
        </div>
      </section>

      <section className="inicio-mas-vendidos" aria-labelledby="mas-vendidos-titulo">
        <h2 id="mas-vendidos-titulo">
          <span>Nuestros productos favoritos</span>
          <strong><span>Los</span> más vendidos</strong>
        </h2>
        <div className="inicio-mas-vendidos-lista">
          {errorMasVendidos && (
            <p role="status">{errorMasVendidos}</p>
          )}
          {productosMasVendidos.map((producto) => (
            <article
              className="inicio-tarjeta-mas-vendido"
              key={producto.id}
            >
              <button
                className="inicio-mas-vendido-imagen-boton"
                type="button"
                aria-label={`Ver detalles de ${producto.nombre}`}
                onClick={() => setProductoSeleccionado(producto)}
              >
                <img
                  className="inicio-mas-vendido-imagen"
                  src={producto.imagen}
                  alt=""
                />
              </button>
              <span className="inicio-mas-vendido-descripcion">
                <button
                  className="inicio-mas-vendido-nombre"
                  type="button"
                  onClick={() => setProductoSeleccionado(producto)}
                >
                  {producto.nombre}
                </button>
                <button
                  className="inicio-mas-vendido-agregar"
                  type="button"
                  aria-label={
                    accionMasVendida === "agregar"
                      ? `Agregar ${producto.nombre} al carrito`
                      : accionMasVendida === "detalle"
                        ? `Ver detalles de ${producto.nombre}`
                        : `Compra no disponible para ${producto.nombre}`
                  }
                  onClick={() => manejarAccionMasVendido(producto)}
                >
                  <img src={iconoMas} alt="" />
                </button>
              </span>
              <span className="inicio-mas-vendido-pie">
                <span className="inicio-mas-vendido-precio">
                  {formatearPrecioMasVendido(producto.precio)}
                </span>
                <span className="inicio-mas-vendido-favorito" aria-hidden="true">
                  <img src={iconoCorazon} alt="" />
                </span>
              </span>
            </article>
          ))}
        </div>
      </section>

      {productoSeleccionado && (
        <DetalleProducto
          producto={productoSeleccionado}
          vistaAdminSoloLectura={administrador}
          onAgregarCarrito={onAgregarCarrito}
          carrito={carrito}
          onCerrar={() => setProductoSeleccionado(null)}
        />
      )}
    </main>
  );
}

export default Inicio;
