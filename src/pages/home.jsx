import { useNavigate } from "react-router";

function Home() {
  let navigate = useNavigate();
  return (
    <div>
      <h1>Bienvenido</h1>
      <button
        onClick={() => {
          navigate("/catalogo");
        }}
      >
        Ver catalogo
      </button>
    </div>
  );
}

export default Home;
