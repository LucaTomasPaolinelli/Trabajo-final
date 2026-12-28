import "../views/contacto.css"

const Contacto = () => {
  return <>
    <div className="contacto">
      <div className="contacto-info">
        <h1>CONTACTANOS</h1>
        <p>¿Tenés alguna consulta o sugerencia?</p>
      </div>

      <div className="formulario-contacto">
        <form>
          <input type="text" placeholder="Tu nombre" />

          <input type="email" placeholder="Tu correo electrónico" />

          <input type="text" placeholder="Asunto" />

          <textarea placeholder="Escribí tu mensaje..."></textarea>

          <button type="button">Enviar mensaje</button>
        </form>
      </div>
    </div>

  </>
}

export { Contacto }