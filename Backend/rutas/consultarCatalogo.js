// HE1-HU3-CA003 · Consultar el catálogo interactivo
// GET /api/productos        lista de productos con filtros opcionales:
//     ?estado=Activo (por defecto) | Inactivo | todos
//     ?categoria=Anillos,Cadenas   (una o varias, separadas por coma)
//     ?precioMin=150000&precioMax=4000000
//     ?q=bright                    (busca en nombre, referencia, categoría y descripción)
// GET /api/productos/mas-vendidos?limite=3
// GET /api/productos/:id    detalle de un producto
import { Router } from "express";
import { ejecutar, SELECT_PRODUCTO, buscarProductoPorId, conUrlFoto } from "../baseDatos.js";
import { CATEGORIAS } from "../validar.js";

const router = Router();

router.get("/mas-vendidos", async (req, res) => {
  const limiteSolicitado = req.query.limite;
  const limiteNumerico =
    typeof limiteSolicitado === "string" && /^\d+$/.test(limiteSolicitado)
      ? Number(limiteSolicitado)
      : 3;
  const limite =
    Number.isInteger(limiteNumerico) && limiteNumerico >= 1 && limiteNumerico <= 10
      ? limiteNumerico
      : 3;

  const { filas } = await ejecutar(`
    SELECT p.id AS "id", p.ref AS "ref", p.nombre AS "nombre", p.precio AS "precio",
           c.nombre AS "categoria", p.stock AS "stock", p.descripcion AS "descripcion",
           p.imagen AS "imagen", p.estado AS "estado",
           NVL(ventas.vendidas, 0) AS "vendidas"
      FROM producto p
      JOIN categoria c ON c.id = p.categoria_id
      LEFT JOIN (
        SELECT d.producto_id, SUM(d.cantidad) AS vendidas
          FROM detalle_pedido d
          JOIN pedido pe ON pe.id = d.pedido_id
         WHERE pe.estado = 'Pagado'
         GROUP BY d.producto_id
      ) ventas ON ventas.producto_id = p.id
     WHERE p.estado = 'Activo' AND p.stock > 0
     ORDER BY NVL(ventas.vendidas, 0) DESC, p.id ASC`);

  const productos = filas.map((fila) => ({
    ...fila,
    vendidas: Number.isFinite(Number(fila.vendidas)) ? Number(fila.vendidas) : 0,
  }));
  const vendidos = productos
    .filter((producto) => producto.vendidas > 0)
    .sort((a, b) => b.vendidas - a.vendidas || a.id - b.id);
  const sinVentas = productos
    .filter((producto) => producto.vendidas === 0)
    .sort((a, b) => b.id - a.id);
  const seleccionados = [
    ...vendidos.slice(0, limite),
    ...sinVentas.slice(0, Math.max(0, limite - vendidos.length)),
  ];

  res.json({ productos: seleccionados.map(conUrlFoto) });
});

router.get("/", async (req, res) => {
  const condiciones = [];
  const datos = {};

  // Por defecto el cliente solo ve los productos activos (HU4)
  let estado = req.query.estado;
  if (!["Activo", "Inactivo", "todos"].includes(estado)) {
    estado = "Activo";
  }

  if (estado === "Activo" || estado === "Inactivo") {
    condiciones.push("p.estado = :estado");
    datos.estado = estado;
  }

  // Escenario 2: filtro por categoría
  if (req.query.categoria) {
    const categorias = String(req.query.categoria)
      .split(",")
      .map((c) => c.trim())
      .filter((c) => CATEGORIAS.includes(c));

    if (categorias.length > 0) {
      const marcadores = categorias.map((_c, i) => `:cat${i}`);
      categorias.forEach((c, i) => (datos[`cat${i}`] = c));
      condiciones.push(`c.nombre IN (${marcadores.join(", ")})`);
    } else {
      // Si enviaron categorías y ninguna es válida (ej. 'Zapatos'), retornar vacio directamente
      return res.json({ productos: [] });
    }
  }

  // Escenario 3: filtro por precio
  const precioMin = Number(req.query.precioMin);
  if (req.query.precioMin && Number.isFinite(precioMin)) {
    condiciones.push("p.precio >= :precioMin");
    datos.precioMin = precioMin;
  }
  const precioMax = Number(req.query.precioMax);
  if (req.query.precioMax && Number.isFinite(precioMax)) {
    condiciones.push("p.precio <= :precioMax");
    datos.precioMax = precioMax;
  }

  // Escenario 4: búsqueda por palabra
  const q = String(req.query.q ?? "").trim().toLowerCase();
  if (q) {
    condiciones.push(`(LOWER(p.nombre) LIKE :q OR LOWER(p.ref) LIKE :q
                       OR LOWER(c.nombre) LIKE :q OR LOWER(p.descripcion) LIKE :q)`);
    datos.q = `%${q}%`;
  }

  const donde = condiciones.length ? `WHERE ${condiciones.join(" AND ")}` : "";
  const { filas } = await ejecutar(`${SELECT_PRODUCTO} ${donde} ORDER BY p.id`, datos);
  res.json({ productos: filas.map(conUrlFoto) });
});

// Escenario 5: detalle ampliado del producto
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const producto = Number.isInteger(id) ? await buscarProductoPorId(id) : null;
  if (!producto) {
    return res.status(404).json({ mensaje: "El producto no existe." });
  }
  res.json({ producto });
});

export default router;