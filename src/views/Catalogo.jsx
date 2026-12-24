import { useEffect, useState } from "react";
import { obtenerJuegos } from "../baseapi/Api";
import { Card } from "../componentes/Cards";
import "../views/catalogo.css"
const Catalogo = () => {
  const [juegos, setJuegos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState("")
  const [genero, setGenero] = useState("Todos")
  const [plataforma, setPlataforma] = useState("Todos")

  const mostrarPlataformas = () =>
    ["Todos", "PC(Windows)", "Web Browser"].map((item) => (
      <button
        key={item}
        className={plataforma === item ? "activo" : "no-activo"}
        onClick={() => setPlataforma(item)}
      >
        {item}
      </button>
    ))


  const mostrarGeneros = () =>
    ["Todos", "Shooter", "RPG", "Battle Royale", "Strategy", "MMORPG", "Sports", "Racing"].map((item) => (
      <button
        key={item}
        className={genero === item ? "activo" : "no-activo"}
        onClick={() => setGenero(item)}>
        {item}
      </button>
    ))


  const juegosFiltrados = juegos.filter((juego) =>
    juego.title.toLowerCase().includes(busqueda.toLowerCase()) && (genero === "Todos" || (juego.genre || "").trim() === genero) && (plataforma === "Todos" || (juego.platform || "").trim() === plataforma))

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
      <div className="filtros">
        <input
          className="buscador"
          type="text"
          placeholder="Escribe un juego..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <div className="categorias">
          {mostrarGeneros()}
        </div>
        <div className="categorias">
          {mostrarPlataformas()}
        </div>
      </div>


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