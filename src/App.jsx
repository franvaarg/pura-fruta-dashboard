import { useMemo, useState } from "react";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("dashboard");

  const [productos, setProductos] = useState([
    { id: 1, nombre: "Piña Gold", categoria: "Fruta", stock: 680, min: 200, precio: 1200 },
    { id: 2, nombre: "Mango Tommy", categoria: "Fruta", stock: 180, min: 150, precio: 900 },
    { id: 3, nombre: "Banano Criollo", categoria: "Fruta", stock: 450, min: 250, precio: 600 },
    { id: 4, nombre: "Papaya Maradol", categoria: "Fruta", stock: 300, min: 180, precio: 800 },
  ]);

  const [ventas, setVentas] = useState([
    {
      id: 1,
      fecha: new Date().toLocaleString(),
      cliente: "Fresh Market Escazú",
      producto: "Piña Gold",
      cantidad: 20,
      precioUnitario: 1200,
      total: 24000,
      metodoPago: "Transferencia",
    },
  ]);

  const [pagosProveedores, setPagosProveedores] = useState([
    {
      id: 1,
      fecha: new Date().toLocaleDateString(),
      proveedor: "Proveedor del Caribe",
      descripcion: "Pago parcial container de piña",
      monto: 85000,
      metodo: "Transferencia",
      estado: "Pagado",
    },
  ]);

  const [containers, setContainers] = useState([
    {
      id: 1,
      fecha: new Date().toLocaleString(),
      tipo: "Entrada",
      codigo: "CONT-001",
      producto: "Piña Gold",
      cantidad: 200,
      origenDestino: "Puerto Limón",
      responsable: "Carlos Vargas",
    },
    {
      id: 2,
      fecha: new Date().toLocaleString(),
      tipo: "Salida",
      codigo: "CONT-002",
      producto: "Banano Criollo",
      cantidad: 120,
      origenDestino: "Exportación Panamá",
      responsable: "María López",
    },
  ]);

  const [movimientos, setMovimientos] = useState([
    {
      id: 1,
      fecha: new Date().toLocaleString(),
      tipo: "Entrada",
      producto: "Piña Gold",
      cantidad: 50,
      responsable: "Carlos",
      motivo: "Compra local",
    },
    {
      id: 2,
      fecha: new Date().toLocaleString(),
      tipo: "Salida",
      producto: "Mango Tommy",
      cantidad: 10,
      responsable: "Fran",
      motivo: "Venta directa",
    },
  ]);

  const [gastos, setGastos] = useState([
    {
      id: 1,
      fecha: new Date().toLocaleDateString(),
      descripcion: "Flete interno",
      categoria: "Logística",
      monto: 12000,
    },
  ]);

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    categoria: "Fruta",
    stock: "",
    min: "",
    precio: "",
  });

  const [movimiento, setMovimiento] = useState({
    tipo: "Entrada",
    producto: "",
    cantidad: "",
    responsable: "",
    motivo: "",
  });

  const [ventaForm, setVentaForm] = useState({
    cliente: "",
    producto: "",
    cantidad: "",
    metodoPago: "Efectivo",
  });

  const [proveedorForm, setProveedorForm] = useState({
    proveedor: "",
    descripcion: "",
    monto: "",
    metodo: "Transferencia",
    estado: "Pagado",
  });

  const [containerForm, setContainerForm] = useState({
    tipo: "Entrada",
    codigo: "",
    producto: "",
    cantidad: "",
    origenDestino: "",
    responsable: "",
  });

  const [gastoForm, setGastoForm] = useState({
    descripcion: "",
    categoria: "Operativo",
    monto: "",
  });

  const agregarProducto = () => {
    if (!nuevoProducto.nombre || !nuevoProducto.stock || !nuevoProducto.min || !nuevoProducto.precio) return;

    const nuevo = {
      id: Date.now(),
      nombre: nuevoProducto.nombre,
      categoria: nuevoProducto.categoria,
      stock: Number(nuevoProducto.stock),
      min: Number(nuevoProducto.min),
      precio: Number(nuevoProducto.precio),
    };

    setProductos((prev) => [...prev, nuevo]);

    setNuevoProducto({
      nombre: "",
      categoria: "Fruta",
      stock: "",
      min: "",
      precio: "",
    });
  };

  const registrarMovimiento = () => {
    if (!movimiento.producto || !movimiento.cantidad) return;

    const cantidad = Number(movimiento.cantidad);

    const productoExiste = productos.find((p) => p.nombre === movimiento.producto);
    if (!productoExiste) return;

    if (movimiento.tipo === "Salida" && productoExiste.stock < cantidad) {
      alert("No hay suficiente stock para registrar esta salida");
      return;
    }

    setProductos((prev) =>
      prev.map((p) =>
        p.nombre === movimiento.producto
          ? {
              ...p,
              stock: movimiento.tipo === "Entrada" ? p.stock + cantidad : p.stock - cantidad,
            }
          : p
      )
    );

    setMovimientos((prev) => [
      {
        id: Date.now(),
        fecha: new Date().toLocaleString(),
        ...movimiento,
        cantidad,
      },
      ...prev,
    ]);

    setMovimiento({
      tipo: "Entrada",
      producto: "",
      cantidad: "",
      responsable: "",
      motivo: "",
    });
  };

  const registrarVenta = () => {
    if (!ventaForm.cliente || !ventaForm.producto || !ventaForm.cantidad) return;

    const cantidad = Number(ventaForm.cantidad);
    const producto = productos.find((p) => p.nombre === ventaForm.producto);
    if (!producto) return;

    if (producto.stock < cantidad) {
      alert("No hay suficiente stock para realizar esta venta");
      return;
    }

    const total = cantidad * producto.precio;

    setProductos((prev) =>
      prev.map((p) =>
        p.nombre === ventaForm.producto ? { ...p, stock: p.stock - cantidad } : p
      )
    );

    setVentas((prev) => [
      {
        id: Date.now(),
        fecha: new Date().toLocaleString(),
        cliente: ventaForm.cliente,
        producto: ventaForm.producto,
        cantidad,
        precioUnitario: producto.precio,
        total,
        metodoPago: ventaForm.metodoPago,
      },
      ...prev,
    ]);

    setMovimientos((prev) => [
      {
        id: Date.now() + 1,
        fecha: new Date().toLocaleString(),
        tipo: "Salida",
        producto: ventaForm.producto,
        cantidad,
        responsable: ventaForm.cliente,
        motivo: "Venta",
      },
      ...prev,
    ]);

    setVentaForm({
      cliente: "",
      producto: "",
      cantidad: "",
      metodoPago: "Efectivo",
    });
  };

  const registrarPagoProveedor = () => {
    if (!proveedorForm.proveedor || !proveedorForm.descripcion || !proveedorForm.monto) return;

    setPagosProveedores((prev) => [
      {
        id: Date.now(),
        fecha: new Date().toLocaleDateString(),
        proveedor: proveedorForm.proveedor,
        descripcion: proveedorForm.descripcion,
        monto: Number(proveedorForm.monto),
        metodo: proveedorForm.metodo,
        estado: proveedorForm.estado,
      },
      ...prev,
    ]);

    setProveedorForm({
      proveedor: "",
      descripcion: "",
      monto: "",
      metodo: "Transferencia",
      estado: "Pagado",
    });
  };

  const registrarContainer = () => {
    if (
      !containerForm.codigo ||
      !containerForm.producto ||
      !containerForm.cantidad ||
      !containerForm.origenDestino
    )
      return;

    const cantidad = Number(containerForm.cantidad);
    const producto = productos.find((p) => p.nombre === containerForm.producto);
    if (!producto) return;

    if (containerForm.tipo === "Salida" && producto.stock < cantidad) {
      alert("No hay suficiente stock para la salida del container");
      return;
    }

    setProductos((prev) =>
      prev.map((p) =>
        p.nombre === containerForm.producto
          ? {
              ...p,
              stock: containerForm.tipo === "Entrada" ? p.stock + cantidad : p.stock - cantidad,
            }
          : p
      )
    );

    setContainers((prev) => [
      {
        id: Date.now(),
        fecha: new Date().toLocaleString(),
        ...containerForm,
        cantidad,
      },
      ...prev,
    ]);

    setMovimientos((prev) => [
      {
        id: Date.now() + 2,
        fecha: new Date().toLocaleString(),
        tipo: containerForm.tipo,
        producto: containerForm.producto,
        cantidad,
        responsable: containerForm.responsable || "Operación logística",
        motivo: `Container ${containerForm.codigo}`,
      },
      ...prev,
    ]);

    setContainerForm({
      tipo: "Entrada",
      codigo: "",
      producto: "",
      cantidad: "",
      origenDestino: "",
      responsable: "",
    });
  };

  const agregarGasto = () => {
    if (!gastoForm.descripcion || !gastoForm.monto) return;

    setGastos((prev) => [
      {
        id: Date.now(),
        fecha: new Date().toLocaleDateString(),
        descripcion: gastoForm.descripcion,
        categoria: gastoForm.categoria,
        monto: Number(gastoForm.monto),
      },
      ...prev,
    ]);

    setGastoForm({
      descripcion: "",
      categoria: "Operativo",
      monto: "",
    });
  };

  const totalVentas = useMemo(
    () => ventas.reduce((acc, venta) => acc + Number(venta.total), 0),
    [ventas]
  );

  const totalGastos = useMemo(
    () => gastos.reduce((acc, gasto) => acc + Number(gasto.monto), 0),
    [gastos]
  );

  const totalPagosProveedores = useMemo(
    () => pagosProveedores.reduce((acc, pago) => acc + Number(pago.monto), 0),
    [pagosProveedores]
  );

  const stockBajo = useMemo(
    () => productos.filter((p) => p.stock <= p.min).length,
    [productos]
  );

  const totalEntradasContainer = useMemo(
    () =>
      containers
        .filter((c) => c.tipo === "Entrada")
        .reduce((acc, c) => acc + Number(c.cantidad), 0),
    [containers]
  );

  const totalSalidasContainer = useMemo(
    () =>
      containers
        .filter((c) => c.tipo === "Salida")
        .reduce((acc, c) => acc + Number(c.cantidad), 0),
    [containers]
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Pura Fruta</h2>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("inventario")}>Inventario</button>
        <button onClick={() => setPage("ventas")}>Ventas</button>
        <button onClick={() => setPage("proveedores")}>Proveedores</button>
        <button onClick={() => setPage("containers")}>Containers</button>
        <button onClick={() => setPage("movimientos")}>Movimientos</button>
        <button onClick={() => setPage("gastos")}>Gastos</button>
      </aside>

      <main className="main">
        {page === "dashboard" && (
          <>
            <h1>Dashboard operativo</h1>

            <div className="cards">
              <div className="card">
                <span>Total ventas</span>
                <strong>₡{totalVentas.toLocaleString()}</strong>
              </div>

              <div className="card">
                <span>Gastos operativos</span>
                <strong>₡{totalGastos.toLocaleString()}</strong>
              </div>

              <div className="card">
                <span>Pagos proveedores</span>
                <strong>₡{totalPagosProveedores.toLocaleString()}</strong>
              </div>

              <div className="card">
                <span>Productos con stock bajo</span>
                <strong>{stockBajo}</strong>
              </div>

              <div className="card">
                <span>Entradas containers</span>
                <strong>{totalEntradasContainer} kg</strong>
              </div>

              <div className="card">
                <span>Salidas containers</span>
                <strong>{totalSalidasContainer} kg</strong>
              </div>
            </div>

            <div className="panel-grid">
              <section className="panel">
                <h3>Últimas ventas</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Cliente</th>
                      <th>Producto</th>
                      <th>Cant.</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ventas.map((venta) => (
                      <tr key={venta.id}>
                        <td>{venta.cliente}</td>
                        <td>{venta.producto}</td>
                        <td>{venta.cantidad}</td>
                        <td>₡{venta.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section className="panel">
                <h3>Alertas de inventario</h3>
                <div className="alerts">
                  {productos
                    .filter((p) => p.stock <= p.min)
                    .map((p) => (
                      <div className="alert-item danger" key={p.id}>
                        {p.nombre} está bajo: {p.stock} disponibles
                      </div>
                    ))}

                  {productos.filter((p) => p.stock <= p.min).length === 0 && (
                    <div className="alert-item success">Todo el inventario está estable</div>
                  )}
                </div>
              </section>
            </div>
          </>
        )}

        {page === "inventario" && (
          <>
            <h1>Inventario</h1>

            <div className="form-card">
              <h3>Agregar producto</h3>
              <div className="form-grid">
                <input
                  placeholder="Nombre"
                  value={nuevoProducto.nombre}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })
                  }
                />
                <input
                  placeholder="Categoría"
                  value={nuevoProducto.categoria}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, categoria: e.target.value })
                  }
                />
                <input
                  type="number"
                  placeholder="Stock inicial"
                  value={nuevoProducto.stock}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, stock: e.target.value })
                  }
                />
                <input
                  type="number"
                  placeholder="Stock mínimo"
                  value={nuevoProducto.min}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, min: e.target.value })
                  }
                />
                <input
                  type="number"
                  placeholder="Precio"
                  value={nuevoProducto.precio}
                  onChange={(e) =>
                    setNuevoProducto({ ...nuevoProducto, precio: e.target.value })
                  }
                />
              </div>
              <button onClick={agregarProducto}>Agregar producto</button>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Stock</th>
                    <th>Mínimo</th>
                    <th>Precio</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map((p) => (
                    <tr key={p.id}>
                      <td>{p.nombre}</td>
                      <td>{p.categoria}</td>
                      <td>{p.stock}</td>
                      <td>{p.min}</td>
                      <td>₡{p.precio.toLocaleString()}</td>
                      <td>
                        <span className={p.stock <= p.min ? "badge danger" : "badge ok"}>
                          {p.stock <= p.min ? "Stock bajo" : "OK"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === "ventas" && (
          <>
            <h1>Ventas</h1>

            <div className="form-card">
              <h3>Registrar venta</h3>
              <div className="form-grid">
                <input
                  placeholder="Cliente"
                  value={ventaForm.cliente}
                  onChange={(e) =>
                    setVentaForm({ ...ventaForm, cliente: e.target.value })
                  }
                />

                <select
                  value={ventaForm.producto}
                  onChange={(e) =>
                    setVentaForm({ ...ventaForm, producto: e.target.value })
                  }
                >
                  <option value="">Seleccionar producto</option>
                  {productos.map((p) => (
                    <option key={p.id} value={p.nombre}>
                      {p.nombre}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Cantidad"
                  value={ventaForm.cantidad}
                  onChange={(e) =>
                    setVentaForm({ ...ventaForm, cantidad: e.target.value })
                  }
                />

                <select
                  value={ventaForm.metodoPago}
                  onChange={(e) =>
                    setVentaForm({ ...ventaForm, metodoPago: e.target.value })
                  }
                >
                  <option>Efectivo</option>
                  <option>Transferencia</option>
                  <option>SINPE</option>
                  <option>Crédito</option>
                </select>
              </div>
              <button onClick={registrarVenta}>Registrar venta</button>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Pago</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {ventas.map((v) => (
                    <tr key={v.id}>
                      <td>{v.fecha}</td>
                      <td>{v.cliente}</td>
                      <td>{v.producto}</td>
                      <td>{v.cantidad}</td>
                      <td>{v.metodoPago}</td>
                      <td>₡{v.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === "proveedores" && (
          <>
            <h1>Pagos a proveedores</h1>

            <div className="form-card">
              <h3>Registrar pago</h3>
              <div className="form-grid">
                <input
                  placeholder="Proveedor"
                  value={proveedorForm.proveedor}
                  onChange={(e) =>
                    setProveedorForm({ ...proveedorForm, proveedor: e.target.value })
                  }
                />

                <input
                  placeholder="Descripción"
                  value={proveedorForm.descripcion}
                  onChange={(e) =>
                    setProveedorForm({ ...proveedorForm, descripcion: e.target.value })
                  }
                />

                <input
                  type="number"
                  placeholder="Monto"
                  value={proveedorForm.monto}
                  onChange={(e) =>
                    setProveedorForm({ ...proveedorForm, monto: e.target.value })
                  }
                />

                <select
                  value={proveedorForm.metodo}
                  onChange={(e) =>
                    setProveedorForm({ ...proveedorForm, metodo: e.target.value })
                  }
                >
                  <option>Transferencia</option>
                  <option>SINPE</option>
                  <option>Efectivo</option>
                </select>

                <select
                  value={proveedorForm.estado}
                  onChange={(e) =>
                    setProveedorForm({ ...proveedorForm, estado: e.target.value })
                  }
                >
                  <option>Pagado</option>
                  <option>Pendiente</option>
                  <option>Parcial</option>
                </select>
              </div>
              <button onClick={registrarPagoProveedor}>Registrar pago</button>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Proveedor</th>
                    <th>Descripción</th>
                    <th>Método</th>
                    <th>Estado</th>
                    <th>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {pagosProveedores.map((pago) => (
                    <tr key={pago.id}>
                      <td>{pago.fecha}</td>
                      <td>{pago.proveedor}</td>
                      <td>{pago.descripcion}</td>
                      <td>{pago.metodo}</td>
                      <td>{pago.estado}</td>
                      <td>₡{pago.monto.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === "containers" && (
          <>
            <h1>Entradas y salidas de containers</h1>

            <div className="form-card">
              <h3>Registrar container</h3>
              <div className="form-grid">
                <select
                  value={containerForm.tipo}
                  onChange={(e) =>
                    setContainerForm({ ...containerForm, tipo: e.target.value })
                  }
                >
                  <option>Entrada</option>
                  <option>Salida</option>
                </select>

                <input
                  placeholder="Código de container"
                  value={containerForm.codigo}
                  onChange={(e) =>
                    setContainerForm({ ...containerForm, codigo: e.target.value })
                  }
                />

                <select
                  value={containerForm.producto}
                  onChange={(e) =>
                    setContainerForm({ ...containerForm, producto: e.target.value })
                  }
                >
                  <option value="">Seleccionar producto</option>
                  {productos.map((p) => (
                    <option key={p.id} value={p.nombre}>
                      {p.nombre}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Cantidad"
                  value={containerForm.cantidad}
                  onChange={(e) =>
                    setContainerForm({ ...containerForm, cantidad: e.target.value })
                  }
                />

                <input
                  placeholder="Origen / Destino"
                  value={containerForm.origenDestino}
                  onChange={(e) =>
                    setContainerForm({
                      ...containerForm,
                      origenDestino: e.target.value,
                    })
                  }
                />

                <input
                  placeholder="Responsable"
                  value={containerForm.responsable}
                  onChange={(e) =>
                    setContainerForm({ ...containerForm, responsable: e.target.value })
                  }
                />
              </div>
              <button onClick={registrarContainer}>Registrar container</button>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Código</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Origen / Destino</th>
                    <th>Responsable</th>
                  </tr>
                </thead>
                <tbody>
                  {containers.map((c) => (
                    <tr key={c.id}>
                      <td>{c.fecha}</td>
                      <td>{c.tipo}</td>
                      <td>{c.codigo}</td>
                      <td>{c.producto}</td>
                      <td>{c.cantidad}</td>
                      <td>{c.origenDestino}</td>
                      <td>{c.responsable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === "movimientos" && (
          <>
            <h1>Movimientos generales</h1>

            <div className="form-card">
              <h3>Registrar entrada o salida manual</h3>
              <div className="form-grid">
                <select
                  value={movimiento.tipo}
                  onChange={(e) =>
                    setMovimiento({ ...movimiento, tipo: e.target.value })
                  }
                >
                  <option>Entrada</option>
                  <option>Salida</option>
                </select>

                <select
                  value={movimiento.producto}
                  onChange={(e) =>
                    setMovimiento({ ...movimiento, producto: e.target.value })
                  }
                >
                  <option value="">Seleccionar producto</option>
                  {productos.map((p) => (
                    <option key={p.id} value={p.nombre}>
                      {p.nombre}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Cantidad"
                  value={movimiento.cantidad}
                  onChange={(e) =>
                    setMovimiento({ ...movimiento, cantidad: e.target.value })
                  }
                />

                <input
                  placeholder="Responsable"
                  value={movimiento.responsable}
                  onChange={(e) =>
                    setMovimiento({ ...movimiento, responsable: e.target.value })
                  }
                />

                <input
                  placeholder="Motivo"
                  value={movimiento.motivo}
                  onChange={(e) =>
                    setMovimiento({ ...movimiento, motivo: e.target.value })
                  }
                />
              </div>
              <button onClick={registrarMovimiento}>Registrar movimiento</button>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Responsable</th>
                    <th>Motivo</th>
                  </tr>
                </thead>
                <tbody>
                  {movimientos.map((m) => (
                    <tr key={m.id}>
                      <td>{m.fecha}</td>
                      <td>{m.tipo}</td>
                      <td>{m.producto}</td>
                      <td>{m.cantidad}</td>
                      <td>{m.responsable}</td>
                      <td>{m.motivo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {page === "gastos" && (
          <>
            <h1>Gastos</h1>

            <div className="form-card">
              <h3>Registrar gasto</h3>
              <div className="form-grid">
                <input
                  placeholder="Descripción"
                  value={gastoForm.descripcion}
                  onChange={(e) =>
                    setGastoForm({ ...gastoForm, descripcion: e.target.value })
                  }
                />
                <input
                  placeholder="Categoría"
                  value={gastoForm.categoria}
                  onChange={(e) =>
                    setGastoForm({ ...gastoForm, categoria: e.target.value })
                  }
                />
                <input
                  type="number"
                  placeholder="Monto"
                  value={gastoForm.monto}
                  onChange={(e) =>
                    setGastoForm({ ...gastoForm, monto: e.target.value })
                  }
                />
              </div>
              <button onClick={agregarGasto}>Registrar gasto</button>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Descripción</th>
                    <th>Categoría</th>
                    <th>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {gastos.map((g) => (
                    <tr key={g.id}>
                      <td>{g.fecha}</td>
                      <td>{g.descripcion}</td>
                      <td>{g.categoria}</td>
                      <td>₡{g.monto.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}