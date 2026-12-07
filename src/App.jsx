import { useState } from "react";

const productos = [
  { id: 1, nombre: "Remera simple", precio: 8500, categoria: "Ropa" },
  { id: 2, nombre: "Jean", precio: 24000, categoria: "Ropa" },
  { id: 3, nombre: "Jean elastisado", precio: 30000, categoria: "Ropa" },
  { id: 4, nombre: "Auriculares", precio: 32000, categoria: "Tecnología" },
  { id: 5, nombre: "Mochila", precio: 18000, categoria: "Accesorios" },
  { id: 6, nombre: "Cargador de telefono", precio: 10000, categoria: "Tecnología" },
  { id: 7, nombre: "Zapatillas deportivas", precio: 75500, categoria: "Ropa" },
  { id: 8, nombre: "Gorra", precio: 12000, categoria: "Ropa" },
  { id: 9, nombre: "Short", precio: 8000, categoria: "Ropa" },
  { id: 10, nombre: "Gafas de sol", precio: 30000, categoria: "Accesorios" },
];

const categorias = ["Todas", ...new Set(productos.map((p) => p.categoria))];

function App() {
  const [categoria, setCategoria] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);

  const visibles = productos.filter((p) => {
    const coincideCategoria = categoria === "Todas" || p.categoria === categoria;
    const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  const total = carrito.reduce((acumulado, item) => acumulado + item.precio, 0);

  function agregar(producto) {
    setCarrito([...carrito, producto]);
  }

  function quitar(indice) {
    setCarrito(carrito.filter((_, i) => i !== indice));
  }

  return (
    <div className="app">
      <h1>Catálogo</h1>

      <div className="layout">
        <section>
          <div className="filtros">
            {categorias.map((c) => (
              <button
                key={c}
                className={c === categoria ? "boton activo" : "boton"}
                onClick={() => setCategoria(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <input
            className="buscador"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar producto..."
          />

          <p className="contador">
            Mostrando: {categoria} ({visibles.length} productos)
          </p>

          <ul className="productos">
            {visibles.map((p) => (
              <li key={p.id} className="tarjeta">
                <span className="nombre">{p.nombre}</span>
                <span className="categoria">{p.categoria}</span>
                <span className="precio">${p.precio.toLocaleString("es-AR")}</span>
                <button className="agregar" onClick={() => agregar(p)}>
                  Agregar
                </button>
              </li>
            ))}
          </ul>
        </section>

        <aside className="carrito">
          <h2>Carrito</h2>

          {carrito.length === 0 ? (
            <p className="vacio">El carrito está vacío</p>
          ) : (
            <div>
              <ul className="items">
                {carrito.map((item, indice) => (
                  <li key={indice} className="item">
                    <span>
                      {item.nombre} - ${item.precio.toLocaleString("es-AR")}
                    </span>
                    <button className="quitar" onClick={() => quitar(indice)}>
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
              <p className="total">Total: ${total.toLocaleString("es-AR")}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;