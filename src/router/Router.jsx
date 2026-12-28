import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../views/Home";
import { Header } from "../componentes/Header";
import { Catalogo } from "../views/Catalogo"
import { Administrar } from "../views/Administrar";
import { Contacto } from "../views/Contacto";
const Router = () => {
  return <>

    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />}></Route>
        <Route path="/administrar" element={<Administrar />}></Route>
        <Route path="/contacto" element={<Contacto />}></Route>
      </Routes>


    </BrowserRouter>
  </>
}
export { Router }