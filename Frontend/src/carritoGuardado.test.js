import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  borrarCarrito,
  cargarCarrito,
  guardarCarrito,
} from "./carritoGuardado.js";

function crearAlmacen() {
  const valores = new Map();
  return {
    getItem: (clave) => valores.get(clave) ?? null,
    setItem: (clave, valor) => valores.set(clave, String(valor)),
    removeItem: (clave) => valores.delete(clave),
  };
}

const datos = {
  carrito: [{ producto: { id: 12, nombre: "Anillo" }, cantidad: 2 }],
  cupon: { codigo: "PROMO2026", porcentaje: 5 },
};

describe("carrito guardado", () => {
  it("guarda y carga el carrito y el cupón", () => {
    const almacen = crearAlmacen();

    guardarCarrito(7, datos, almacen);

    assert.deepEqual(cargarCarrito(7, almacen), datos);
  });

  it("mantiene separados los carritos de distintas cuentas", () => {
    const almacen = crearAlmacen();
    guardarCarrito(7, datos, almacen);
    guardarCarrito(8, { carrito: [], cupon: null }, almacen);

    assert.deepEqual(cargarCarrito(7, almacen), datos);
    assert.deepEqual(cargarCarrito(8, almacen), { carrito: [], cupon: null });
  });

  it("no guarda ni carga si no hay usuario", () => {
    const almacen = crearAlmacen();

    assert.equal(guardarCarrito(null, datos, almacen), false);
    assert.deepEqual(cargarCarrito(undefined, almacen), { carrito: [], cupon: null });
  });

  it("devuelve un carrito vacío si el JSON está dañado o su estructura no es válida", () => {
    const almacen = crearAlmacen();
    almacen.setItem("eden.carrito.7", "{");
    assert.deepEqual(cargarCarrito(7, almacen), { carrito: [], cupon: null });

    almacen.setItem("eden.carrito.7", JSON.stringify({ carrito: "inválido", cupon: null }));
    assert.deepEqual(cargarCarrito(7, almacen), { carrito: [], cupon: null });

    almacen.setItem("eden.carrito.7", JSON.stringify({
      carrito: [{ producto: { id: "7" }, cantidad: 1 }],
      cupon: null,
    }));
    assert.deepEqual(cargarCarrito(7, almacen), { carrito: [], cupon: null });
  });

  it("descarta entradas con cantidades inválidas", () => {
    const almacen = crearAlmacen();
    almacen.setItem("eden.carrito.7", JSON.stringify({
      carrito: [
        { producto: { id: 1 }, cantidad: 0 },
        { producto: { id: 2 }, cantidad: -1 },
        { producto: { id: 3 }, cantidad: 1.5 },
        { producto: { id: 4 }, cantidad: 2 },
      ],
      cupon: null,
    }));

    assert.deepEqual(cargarCarrito(7, almacen), {
      carrito: [{ producto: { id: 4 }, cantidad: 2 }],
      cupon: null,
    });
  });

  it("borra solo el carrito de la cuenta indicada", () => {
    const almacen = crearAlmacen();
    guardarCarrito(7, datos, almacen);
    guardarCarrito(8, datos, almacen);

    borrarCarrito(7, almacen);

    assert.deepEqual(cargarCarrito(7, almacen), { carrito: [], cupon: null });
    assert.deepEqual(cargarCarrito(8, almacen), datos);
  });

  it("tolera errores del almacenamiento", () => {
    const almacen = {
      getItem() { throw new Error("falló la lectura"); },
      setItem() { throw new Error("falló la escritura"); },
      removeItem() { throw new Error("falló el borrado"); },
    };

    assert.equal(guardarCarrito(7, datos, almacen), false);
    assert.deepEqual(cargarCarrito(7, almacen), { carrito: [], cupon: null });
    assert.equal(borrarCarrito(7, almacen), false);
  });
});
