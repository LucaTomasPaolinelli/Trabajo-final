
import { useEffect, useState } from "react";
import { obtenerJuegos } from "../baseapi/Api.js";
import { Card } from "../componentes/Cards.jsx";
import "./Home.css"

const Home = () => {
  const [Juegos, setJuegos] = useState([]);

  useEffect(() => {
    const cargarJuegos = async () => {
      const data = await obtenerJuegos();
      console.log(data)
      setJuegos(data);
    };

    cargarJuegos();
  }, []);

  return (
    <div className="home">
      <h1>VIDEOJUEGOS DESTACADOS</h1>
      <div className="Contenedor-juegos">
        {Juegos.slice(0, 6).map((juego) => (
          <Card key={juego.id} juego={juego} />
        ))}
      </div>
    </div>
  );
};

export default Home;
