import Inicio from "./Inicio";

function InicioUsuario({ productos, carrito = [], onAgregarCarrito }) {
  return (
    <Inicio
      usuario
      productos={productos}
      carrito={carrito}
      onAgregarCarrito={onAgregarCarrito}
    />
  );
}

export default InicioUsuario;
