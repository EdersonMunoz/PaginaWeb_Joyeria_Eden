const CLAVE_CARRITO = "eden.carrito.";

function carritoVacio() {
  return { carrito: [], cupon: null };
}

function tieneUsuarioId(usuarioId) {
  return usuarioId !== null && usuarioId !== undefined && usuarioId !== "";
}

function obtenerAlmacen(almacen) {
  return almacen ?? globalThis.localStorage;
}

function formaEntradaValida(item) {
  return (
    item !== null &&
    typeof item === "object" &&
    item.producto !== null &&
    typeof item.producto === "object" &&
    Number.isFinite(item.producto.id)
  );
}

function cantidadValida(item) {
  return Number.isInteger(item.cantidad) && item.cantidad >= 1;
}

function cuponValido(cupon) {
  return (
    cupon === null ||
    (cupon !== null &&
      typeof cupon === "object" &&
      !Array.isArray(cupon) &&
      typeof cupon.codigo === "string" &&
      Number.isFinite(cupon.porcentaje))
  );
}

export function guardarCarrito(usuarioId, estado, almacen) {
  if (!tieneUsuarioId(usuarioId)) return false;

  try {
    const { carrito, cupon } = estado;
    obtenerAlmacen(almacen).setItem(
      `${CLAVE_CARRITO}${usuarioId}`,
      JSON.stringify({ carrito, cupon }),
    );
    return true;
  } catch {
    return false;
  }
}

export function cargarCarrito(usuarioId, almacen) {
  if (!tieneUsuarioId(usuarioId)) return carritoVacio();

  try {
    const guardado = obtenerAlmacen(almacen).getItem(`${CLAVE_CARRITO}${usuarioId}`);
    if (guardado === null) return carritoVacio();

    const datos = JSON.parse(guardado);
    if (
      datos === null ||
      typeof datos !== "object" ||
      !Array.isArray(datos.carrito) ||
      !datos.carrito.every(formaEntradaValida) ||
      !cuponValido(datos.cupon)
    ) {
      return carritoVacio();
    }

    return {
      carrito: datos.carrito.filter(cantidadValida),
      cupon: datos.cupon,
    };
  } catch {
    return carritoVacio();
  }
}

export function borrarCarrito(usuarioId, almacen) {
  if (!tieneUsuarioId(usuarioId)) return false;

  try {
    obtenerAlmacen(almacen).removeItem(`${CLAVE_CARRITO}${usuarioId}`);
    return true;
  } catch {
    return false;
  }
}
