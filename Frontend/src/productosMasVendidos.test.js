import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  accionTarjetaMasVendida,
  formatearPrecioMasVendido,
} from "./productosMasVendidos.js";

describe("productos más vendidos", () => {
  it("formatea el precio con el separador local y el signo de pesos", () => {
    assert.equal(formatearPrecioMasVendido(1234567), "$1.234.567");
  });

  it("decide si el más vendido se agrega, muestra detalle o no hace compra", () => {
    const agregar = () => {};

    assert.equal(
      accionTarjetaMasVendida({ usuario: true, onAgregarCarrito: agregar }),
      "agregar",
    );
    assert.equal(accionTarjetaMasVendida({ usuario: true }), "detalle");
    assert.equal(accionTarjetaMasVendida({}), "detalle");
    assert.equal(
      accionTarjetaMasVendida({
        administrador: true,
        usuario: true,
        onAgregarCarrito: agregar,
      }),
      "ninguna",
    );
  });
});
