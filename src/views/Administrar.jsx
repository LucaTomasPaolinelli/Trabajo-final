import { useState } from "react";
import { Card } from "../componentes/Cards";
import "../views/administrar.css"




const Administrar = () => {
  const [juegos, setJuegos] = useState(() => {
    return JSON.parse(localStorage.getItem("misJuegos")) || [];
  })
  const [nombre, setNombre] = useState("");
  const [genero, setGenero] = useState("");
  const [plataforma, setPlataforma] = useState("");
  const [imagen, setImagen] = useState("");
  const [modificar, setModificar] = useState(null)

  const modificarJuego = (juego) => {
    setModificar(juego.id)
    setGenero(juego.genre)
    setNombre(juego.title)
    setPlataforma(juego.platform)
    setImagen(juego.thumbnail)
  }

  const eliminarJuego = (id) => {
    const juegosActualizados = juegos.filter((juego) => juego.id !== id)
    setJuegos(juegosActualizados)
    localStorage.setItem("misJuegos", JSON.stringify(juegosActualizados))
  }

  const agregarJuego = (e) => {
    e.preventDefault()

    let juegosActualizados;

    const nuevoJuego = {
      id: modificar || crypto.randomUUID(),
      title: nombre,
      genre: genero,
      platform: plataforma,
      thumbnail: imagen
    }
    if (modificar) { juegosActualizados = juegos.map((juego) => juego.id === modificar ? nuevoJuego : juego) }
    else {
      juegosActualizados = [...juegos, nuevoJuego]
    }
    localStorage.setItem("misJuegos", JSON.stringify(juegosActualizados));
    setJuegos(juegosActualizados)
    setModificar(null)
    console.log(nuevoJuego)
    setNombre("")
    setGenero("")
    setImagen("")
    setPlataforma("")
  }

  return <>
    <div className="administrar">
      <h1>ADMINISTRAR VIDEOJUEGOS</h1>
      <p>Desde esta pagina podes administrar videojuegos...</p>
    </div>
    <div className="formulario">
      <form>
        <input
          type="text"
          placeholder="Nombre del videojuego"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="text"
          placeholder="Ingrese su Genero"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
        />
        <input
          type="text"
          placeholder="Ingrese la Plataforma"
          value={plataforma}
          onChange={(e) => setPlataforma(e.target.value)}
        />
        <input
          type="text"
          placeholder="Ingrese la URL de la imagen"
          value={imagen}
          onChange={(e) => setImagen(e.target.value)}
        />
        <button
          type="submit"
          onClick={agregarJuego}>
          {modificar ? "Aplicar cambios" : "Agregar juego"}
        </button>
      </form>
    </div>
    <div className="mis-videojuegos">
      <h2>Mis videojuegos</h2>
      <div className="contenedor-juegos">
        {
          juegos.map((juego) => (
            <div key={juego.id}>
              <Card juego={juego}> </Card>
              <button className="btn-eliminar" onClick={() => eliminarJuego(juego.id)}> Eliminar</button>
              <button className="btn-editar"
                onClick={() => modificarJuego(juego)}
              >
                Editar
              </button>
            </div>

          ))
        }
      </div>
    </div>
  </>
















}
export { Administrar }