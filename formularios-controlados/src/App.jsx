import { useState } from "react";
import "./App.css";

function App() {
  const [busca, setBusca] = useState("");
  const [resultados, setResultados] = useState([]);
  const [detalhes, setDetalhes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  async function buscarFilmes() {
    if (!busca) return;

    setLoading(true);
    setErro(null);
    setResultados([]);
    setDetalhes(null);

    try {
      const response = await fetch(
        `https://imdb.iamidiotareyoutoo.com/search?q=${encodeURIComponent(busca)}`
      );

      const data = await response.json();

      if (!data.ok) {
        throw new Error("Erro ao buscar filmes");
      }

      setResultados(data.description || []);
    } catch (err) {
      setErro("Erro ao buscar dados");
    } finally {
      setLoading(false);
    }
  }

  async function buscarDetalhes(id) {
    setLoading(true);
    setErro(null);

    try {
      const response = await fetch(
        `https://imdb.iamidiotareyoutoo.com/search?tt=${id}`
      );

      const data = await response.json();
      setDetalhes(data);
    } catch {
      setErro("Erro ao buscar detalhes");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>🎬 Busca de Filmes</h1>

      <div className="busca">
        <input
          type="text"
          placeholder="Digite um filme..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <button onClick={buscarFilmes} disabled={loading}>
          Buscar
        </button>
        <button onClick={() => {
          setBusca("");
          setResultados([]);
          setDetalhes(null);
        }}>
          Limpar
        </button>
      </div>

      {loading && <p>🔄 Carregando...</p>}
      {erro && <p className="erro">{erro}</p>}

      {!loading && resultados.length === 0 && !erro && (
        <p>Digite um filme para buscar 🎥</p>
      )}

      <div className="lista">
        {resultados.map((filme) => (
          <div
            key={filme["#IMDB_ID"]}
            className="card"
            onClick={() => buscarDetalhes(filme["#IMDB_ID"])}
          >
            <img
              src={filme["#IMG_POSTER"] || 'https://via.placeholder.com/200'}
              alt={filme["#TITLE"]}
            />
            <h3>{filme["#TITLE"]}</h3>
            <p>📅 {filme["#YEAR"]}</p>
            <p>🎭 {filme["#ACTORS"]}</p>
          </div>
        ))}
      </div>

      {detalhes && (
        <div className="detalhes">
          <h2>📌 Detalhes</h2>
          <img src={detalhes.image} alt={detalhes.name} />
          <p><strong>🎬 Nome:</strong> {detalhes.name}</p>
          <p><strong>📝 Descrição:</strong> {detalhes.description}</p>
          <a href={detalhes.url} target="_blank">Ver no IMDb</a>
        </div>
      )}
    </div>
  );
}

export default App;