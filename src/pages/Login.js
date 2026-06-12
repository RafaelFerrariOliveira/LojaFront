import { useState } from "react";
import api from "../services/api";
import "../styles/Login.css";

function Login() {


const [usuario, setUsuario] =
    useState("");

const [senha, setSenha] =
    useState("");

async function fazerLogin(e) {

    e.preventDefault();

    try {

        const response =
            await api.post(
                "/Auth/login",
                {
                    usuario,
                    senha
                }
            );

        console.log(
            response.data
        );

        localStorage.setItem(
            "token",
            response.data.token
        );

        window.location.href =
            "/home";

    } catch (erro) {

        console.log(
            erro.response
        );

        alert(
            "Usuário ou senha inválidos"
        );
    }
}

return (

    <div className="login-container">

        <form
            className="login-form"
            onSubmit={fazerLogin}
        >

            <h1>Login</h1>

            <input
                type="text"
                placeholder="Usuário"
                value={usuario}
                onChange={(e) =>
                    setUsuario(
                        e.target.value
                    )
                }
            />

            <input
                type="password"
                placeholder="Senha"
                value={senha}
                onChange={(e) =>
                    setSenha(
                        e.target.value
                    )
                }
            />

            <button type="submit">
                Entrar
            </button>

        </form>

    </div>
);


}

export default Login;
