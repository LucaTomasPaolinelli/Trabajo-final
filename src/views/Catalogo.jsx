import { useEffect, useState } from "react";
import { obtenerJuegos } from "../baseapi/Api";
import { Card } from "../componentes/Cards";
import "../views/catalogo.css"
const Catalogo = () => {
  const [juegos, setJuegos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState("")


  const juegosFiltrados = juegos.filter((juego) =>
    juego.title.toLowerCase().includes(busqueda.toLowerCase()))


  useEffect(() => {
    const cargarJuegos = async () => {
      const data = await obtenerJuegos();
      setJuegos(data);
      setCargando(false);
    };
    cargarJuegos()
  }, []);

  return (
    <div className="catalogo">
      <h1>Nuestro Catálogo</h1>
      <input
        type="text"
        placeholder="Escribe un juego..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando ? (
        <p>Cargando videojuegos</p>
      ) : (
        <div className="contenedor-juegos">
          {juegosFiltrados.length > 0 ? (
            juegosFiltrados.map((juego) => (
              <Card key={juego.id} juego={juego} />
            ))
          ) : <p> No se encontraron juegos</p>
          }
        </div>
      )}
    </div>
  );
}
export { Catalogo }