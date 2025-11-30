import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Bombonas.css";

export default function Bombonas() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Verifica login
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (!storedUser) navigate("/");
    setUser(storedUser);
  }, [navigate]);

  if (!user) return null;

  // Dados simulados (podem vir da API futuramente)
  const totalBombonas = 120;
  const emTransito = 35;
  const entregues = 85;

  return (
    <div className="bombonas-container">
       <header className="header">
        <button className="header-btn" onClick={() => navigate("/")}>
          Sair
        </button>
      </header>

      <div className="conteudo">
        <h1>Bombonas</h1>
        {/* contadores, cards, etc */}
      </div>

      <main className="bombonas-main">

        <div className="card">
          <h2>Total de Bombonas</h2>
          <p className="numero total">{totalBombonas}</p>
        </div>

        <div className="card">
          <h2>Em Trânsito</h2>
          <p className="numero transito">{emTransito}</p>
        </div>

        <div className="card">
          <h2>Entregues</h2>
          <p className="numero entregues">{entregues}</p>
        </div>

      </main>

      <div className="map-button-area">
        <button onClick={() => navigate("/dashboard")}>
          Ver mapa de localização
        </button>
      </div>
    </div>
  );
}
