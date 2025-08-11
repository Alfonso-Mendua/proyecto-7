import "./cardStyle.css";
function Card({ url }) {

    function agregar() {
        console.log('agregando al carrito');
    }

  return (
    <div className="card">
      <p className="card-titulo">Titulo</p>
      <div className="cont-img">
        <img className="image" src={url} alt="img" />
      </div>
      <div>
        <button onClick={agregar} >Agregar</button>
      </div>
    </div>
  );
}

export default Card;
