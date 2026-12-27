import { Link } from "react-router-dom";
import "./header.css"

const Header = () => {
  return <>
    <header className="header">
      <h2>JUEGOS UTN</h2>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/administrar">Administrar </Link></li>
          <li> <Link to="/catalogo"> Catalogo</Link></li>
          <li><Link to="/contacto">Contacto</Link> </li>
        </ul>
      </nav>
    </header>

  </>
}
export { Header }