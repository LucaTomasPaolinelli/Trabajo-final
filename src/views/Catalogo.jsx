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
  const [verTodos, setVerTodos] = useState(false)
  const [misJuegos, setMisJuegos] = useState([]);

  const mostrarPlataformas = () =>
    ["Todos", "PC (Windows)", "Web Browser"].map((item) => (
      <button
        key={item}
        className={plataforma === item ? "activo" : "no-activo"}
        onClick={() => setPlataforma(item)}
      >
        {item}
      </button>
    ))


  const mostrarGeneros = () => {
    const generos = [
      "Todos", "Shooter", "RPG", "Battle Royale",
      "Strategy", "MMORPG", "Sports", "Racing",
      "ARPG", "Action RPG", "MMOARPG", "Fighting",
      "Simulation", "Card", "Social", "MMO",
      "MOBA", "Card Game", "Dungeon Crawler",
      "Action Game", "Action", "Fantasy"
    ];
    const generosVisibles = verTodos ? generos : generos.slice(0, 8)
    return generosVisibles.map((item) =>
      <button
        key={item}
        className={genero === item ? "activo" : "no-activo"}
        onClick={() => setGenero(item)}>
        {item}
      </button>)
  }


  const todosLosJuegos = [...juegos, ...misJuegos]
  const juegosFiltrados = todosLosJuegos.filter((juego) =>
    juego.title.toLowerCase().includes(busqueda.toLowerCase()) && (genero === "Todos" || (juego.genre || "").trim() === genero) && (plataforma === "Todos" || (juego.platform || "").trim() === plataforma))

  useEffect(() => {
    const cargarJuegos = async () => {
      const data = await obtenerJuegos();
      setJuegos(data);
      const guardados = JSON.parse(localStorage.getItem("misJuegos")) || [];
      setMisJuegos(guardados);
      setCargando(false);
    };
    cargarJuegos()
  }, []);

  return (
    <div className="catalogo">
      <h1>Nuestro Catálogo</h1>
      <div className="contenido-catalogo">
        <div className="filtros">
          <h2>Filtra tus videojuegos</h2>
          <input
            className="buscador"
            type="text"
            placeholder="Escribe un juego..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <h3>Categorias</h3>
          <div className="categorias">
            {mostrarGeneros()}
            <button
              className="ver-mas"
              onClick={() => setVerTodos(!verTodos)}
            >
              {verTodos ? "Ver menos" : "Ver mas"}
            </button>
          </div>
          <h3>Plataformas</h3>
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
    </div>

  );
}
export { Catalogo }