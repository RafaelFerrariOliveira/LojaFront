import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Clientes.css";

function Clientes() {


const [clientes, setClientes] =
    useState([]);

const [idEditar, setIdEditar] =
    useState(null);

const [nome, setNome] =
    useState("");

const [email, setEmail] =
    useState("");

const [telefone, setTelefone] =
    useState("");

useEffect(() => {
    listarClientes();
}, []);

async function listarClientes() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        const response =
            await api.get(
                "/Cliente/Get_Cliente",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        setClientes(
            response.data
        );

    } catch {

        alert(
            "Erro ao carregar clientes"
        );
    }
}

async function salvarCliente() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        if (idEditar) {

            await api.put(
                `/Cliente/Upodate_Cliente?id=${idEditar}`,
                {
                    nome,
                    email,
                    telefone
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        } else {

            await api.post(
                "/Cliente/Create_Cliete",
                {
                    nome,
                    email,
                    telefone
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );
        }

        limparFormulario();

        listarClientes();

    } catch {

        alert(
            "Erro ao salvar"
        );
    }
}

function editarCliente(cliente) {

    setIdEditar(
        cliente.id
    );

    setNome(
        cliente.nome
    );

    setEmail(
        cliente.email
    );

    setTelefone(
        cliente.telefone
    );
}

async function excluirCliente(id) {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        await api.delete(
            `/Cliente/Delete_ById?id=${id}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        listarClientes();

    } catch {

        alert(
            "Erro ao excluir"
        );
    }
}

function limparFormulario() {

    setIdEditar(
        null
    );

    setNome("");

    setEmail("");

    setTelefone("");
}

return (

    <div className="container">

        <h1>Clientes</h1>

        <div className="formulario">

            <input
                placeholder="Nome"
                value={nome}
                onChange={(e) =>
                    setNome(
                        e.target.value
                    )
                }
            />

            <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                    setEmail(
                        e.target.value
                    )
                }
            />

            <input
                placeholder="Telefone"
                value={telefone}
                onChange={(e) =>
                    setTelefone(
                        e.target.value
                    )
                }
            />

            <button
                onClick={
                    salvarCliente
                }
            >
                {
                    idEditar
                    ? "Atualizar"
                    : "Salvar"
                }
            </button>

        </div>

        <table>

            <thead>

                <tr>

                    <th>Nome</th>

                    <th>Email</th>

                    <th>Telefone</th>

                    <th>Ações</th>

                </tr>

            </thead>

            <tbody>

                {
                    clientes.map(
                        (cliente) => (

                            <tr
                                key={
                                    cliente.id
                                }
                            >

                                <td>
                                    {cliente.nome}
                                </td>

                                <td>
                                    {cliente.email}
                                </td>

                                <td>
                                    {cliente.telefone}
                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            editarCliente(
                                                cliente
                                            )
                                        }
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() =>
                                            excluirCliente(
                                                cliente.id
                                            )
                                        }
                                    >
                                        Excluir
                                    </button>

                                </td>

                            </tr>

                        )
                    )
                }

            </tbody>

        </table>

    </div>

);


}

export default Clientes;
