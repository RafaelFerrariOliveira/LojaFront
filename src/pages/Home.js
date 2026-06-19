import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {


const navigate =
    useNavigate();

function abrirClientes() {

    navigate(
        "/clientes"
    );
}

function abrirProdutos() {

    navigate(
        "/produtos"
    );
}

function abrirSalas() {

    navigate(
        "/salas"
    );
}

return (

    <div className="home-container">

        <h1>
            Sistema Loja
        </h1>

        <div className="cards">

            <button
                className="card"
                onClick={
                    abrirClientes
                }
            >
                Clientes
            </button>

            <button
                className="card"
                onClick={
                    abrirProdutos
                }
            >
                Produtos
            </button>

            <button
                className="card"
                onClick={
                    abrirSalas
                }
            >
                Salas de Reunião
            </button>

        </div>

    </div>
);


}

export default Home;