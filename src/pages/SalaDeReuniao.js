import { useState, useEffect } from "react";

// Ajuste a porta conforme o console do seu LojaApi ("Now listening on: ...")
const API_URL = "http://localhost:5023";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
      });

      if (!response.ok) {
        throw new Error("Credenciais inválidas");
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);
      onLogin(data.token);
    } catch (err) {
      setErro("Falha no login. Verifique suas credenciais.");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          Email:{" "}
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          Senha:{" "}
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>
        <button type="submit">Entrar</button>
        {erro && <div className="error">{erro}</div>}
      </form>
    </div>
  );
}

function CrudSalas({ token, onLogout }) {
  const [salas, setSalas] = useState([]);
  const [nome, setNome] = useState("");
  const [capacidade, setCapacidade] = useState("");
  const [possuiProjetor, setPossuiProjetor] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    carregarSalas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function carregarSalas() {
    try {
      const response = await fetch(`${API_URL}/salas`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.status === 401) {
        onLogout();
        return;
      }
      if (!response.ok) throw new Error("Erro ao carregar");

      const data = await response.json();
      setSalas(data);
    } catch (err) {
      setMensagem("Erro ao carregar salas");
    }
  }

  async function salvarSala(e) {
    e.preventDefault();
    const sala = { nome, capacidade: parseInt(capacidade, 10), possuiProjetor };
    try {
      let response;
      if (editandoId === null) {
        response = await fetch(`${API_URL}/salas`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(sala)
        });
      } else {
        response = await fetch(`${API_URL}/salas/${editandoId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(sala)
        });
      }

      if (!response.ok) throw new Error("Erro na requisição");

      setMensagem("Operação realizada com sucesso!");
      limparForm();
      carregarSalas();
    } catch (err) {
      setMensagem("Erro ao salvar sala");
    }
  }

  async function excluirSala(id) {
    if (!window.confirm("Tem certeza?")) return;
    try {
      const response = await fetch(`${API_URL}/salas/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!response.ok) throw new Error("Erro ao excluir");

      setMensagem("Sala excluída!");
      carregarSalas();
    } catch (err) {
      setMensagem("Erro ao excluir");
    }
  }

  function editarSala(sala) {
    setEditandoId(sala.id);
    setNome(sala.nome);
    setCapacidade(sala.capacidade);
    setPossuiProjetor(sala.possuiProjetor);
  }

  function limparForm() {
    setEditandoId(null);
    setNome("");
    setCapacidade("");
    setPossuiProjetor(false);
  }

  return (
    <div>
      <h2>Gerenciar Salas de Reunião</h2>
      {mensagem && <div className="success">{mensagem}</div>}
      <form onSubmit={salvarSala}>
        <div>
          Nome:{" "}
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
        <div>
          Capacidade:{" "}
          <input
            type="number"
            min="1"
            value={capacidade}
            onChange={(e) => setCapacidade(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Possui Projetor:</label>
          <input
            type="checkbox"
            checked={possuiProjetor}
            onChange={(e) => setPossuiProjetor(e.target.checked)}
          />
        </div>
        <button type="submit">{editandoId ? "Atualizar" : "Adicionar"}</button>
        <button type="button" onClick={limparForm}>
          Cancelar
        </button>
      </form>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Capacidade</th>
            <th>Projetor</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {salas.map((sala) => (
            <tr key={sala.id}>
              <td>{sala.id}</td>
              <td>{sala.nome}</td>
              <td>{sala.capacidade}</td>
              <td>{sala.possuiProjetor ? "Sim" : "Não"}</td>
              <td>
                <button onClick={() => editarSala(sala)}>Editar</button>
                <button onClick={() => excluirSala(sala.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SalaDeReuniao() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const handleLogin = (novoToken) => {
    localStorage.setItem("token", novoToken);
    setToken(novoToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div className="container">
      {token ? (
        <>
          <button onClick={handleLogout} style={{ float: "right" }}>
            Sair
          </button>
          <CrudSalas token={token} onLogout={handleLogout} />
        </>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}