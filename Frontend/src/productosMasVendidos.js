const formatoPrecio = new Intl.NumberFormat("es-CO", {
  maximumFractionDigits: 0,
});

export function formatearPrecioMasVendido(precio) {
  return `$${formatoPrecio.format(precio)}`;
}

export function accionTarjetaMasVendida({
  administrador = false,
  usuario = false,
  onAgregarCarrito,
}) {
  if (administrador) return "ninguna";
  if (usuario && typeof onAgregarCarrito === "function") return "agregar";
  return "detalle";
}
