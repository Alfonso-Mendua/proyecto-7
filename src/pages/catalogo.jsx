import React from "react";
import ContenCard from "../components/conten-card/conten-card";
import { useNavigate } from "react-router";

function Catalogo() {
    let navigate = useNavigate()
  return (
    <div>
      <h1>Mi app <button onClick={()=> navigate('/')} >Back</button></h1>
      <ContenCard />
      <ContenCard />
      <ContenCard />
      <p>componente solo</p>
    </div>
  );
}

export default Catalogo;
