import "./cards.css"

const Card = ({ juego }) => {
  return <>
    <div className="card">
      <h3>{juego.title}</h3>
      <img src={juego.thumbnail} alt="" />
      <div className="info-card">
        <p>{juego.genre}</p>
        <p>{juego.platform}</p>
      </div>
    </div>
  </>
}
export { Card }