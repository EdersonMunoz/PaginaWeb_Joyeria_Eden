import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  agregarProducto,
  bd,
  pedir,
  prepararEntorno,
} from "./ayudasCompras.js";

prepararEntorno();

function registrarVenta(producto, cantidad, estado = "Pagado") {
  const pedidoId = bd.pedidos.length + 1;
  bd.pedidos.push({ id: pedidoId, estado });
  bd.detalles.push({ pedidoId, productoId: producto.id, cantidad });
}

describe("GET /api/productos/mas-vendidos", () => {
  test("ordena por ventas descendentes y desempata por id ascendente", async () => {
    const primero = agregarProducto();
    const empateIdMenor = agregarProducto();
    const tercero = agregarProducto();
    const empateIdMayor = agregarProducto();
    registrarVenta(primero, 8);
    registrarVenta(empateIdMenor, 5);
    registrarVenta(tercero, 2);
    registrarVenta(empateIdMayor, 5);

    const respuesta = await pedir("/api/productos/mas-vendidos?limite=4");

    assert.equal(respuesta.estado, 200);
    assert.deepEqual(
      respuesta.cuerpo.productos.map((producto) => [producto.id, producto.vendidas]),
      [
        [primero.id, 8],
        [empateIdMenor.id, 5],
        [empateIdMayor.id, 5],
        [tercero.id, 2],
      ],
    );
    assert.equal(
      respuesta.cuerpo.productos[0].imagen,
      `${process.env.FOTOS_PAR_URL.replace("/p/TOKEN-SECRETO", "")}${primero.imagen}`,
    );
  });

  test("usa el límite por defecto e ignora valores inválidos", async () => {
    for (let id = 0; id < 5; id += 1) agregarProducto();

    const respuestas = await Promise.all([
      pedir("/api/productos/mas-vendidos"),
      pedir("/api/productos/mas-vendidos?limite=0"),
      pedir("/api/productos/mas-vendidos?limite=2.5"),
      pedir("/api/productos/mas-vendidos?limite=incorrecto"),
    ]);

    for (const respuesta of respuestas) {
      assert.equal(respuesta.cuerpo.productos.length, 3);
    }
  });

  test("acepta diez como máximo y usa el defecto cuando el límite lo supera", async () => {
    for (let id = 0; id < 12; id += 1) agregarProducto();

    const [maximo, fueraDeRango] = await Promise.all([
      pedir("/api/productos/mas-vendidos?limite=10"),
      pedir("/api/productos/mas-vendidos?limite=11"),
    ]);

    assert.equal(maximo.cuerpo.productos.length, 10);
    assert.equal(fueraDeRango.cuerpo.productos.length, 3);
  });

  test("excluye productos inactivos y sin stock", async () => {
    const activo = agregarProducto();
    agregarProducto({ estado: "Inactivo" });
    agregarProducto({ stock: 0 });

    const respuesta = await pedir("/api/productos/mas-vendidos");

    assert.deepEqual(
      respuesta.cuerpo.productos.map((producto) => producto.id),
      [activo.id],
    );
  });

  test("rellena con productos activos sin ventas empezando por los ids más altos", async () => {
    const vendido = agregarProducto();
    const rellenoMenor = agregarProducto();
    const rellenoMedio = agregarProducto();
    const rellenoMayor = agregarProducto();
    registrarVenta(vendido, 3);

    const respuesta = await pedir("/api/productos/mas-vendidos?limite=4");

    assert.deepEqual(
      respuesta.cuerpo.productos.map((producto) => [producto.id, producto.vendidas]),
      [
        [vendido.id, 3],
        [rellenoMayor.id, 0],
        [rellenoMedio.id, 0],
        [rellenoMenor.id, 0],
      ],
    );
  });

  test("no cuenta ventas de pedidos que no estén pagados", async () => {
    const productoPagado = agregarProducto();
    const productoPendiente = agregarProducto();
    registrarVenta(productoPagado, 2);
    registrarVenta(productoPendiente, 20, "Pendiente");

    const respuesta = await pedir("/api/productos/mas-vendidos?limite=2");

    assert.deepEqual(
      respuesta.cuerpo.productos.map((producto) => [producto.id, producto.vendidas]),
      [
        [productoPagado.id, 2],
        [productoPendiente.id, 0],
      ],
    );
  });

  test("la ruta mas-vendidos no se interpreta como un id", async () => {
    agregarProducto();

    const respuesta = await pedir("/api/productos/mas-vendidos");

    assert.equal(respuesta.estado, 200);
    assert.equal(respuesta.cuerpo.productos.length, 1);
    assert.equal(respuesta.cuerpo.producto, undefined);
  });
});
