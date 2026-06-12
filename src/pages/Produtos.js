import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Produtos.css";

function Produtos() {


const [produtos, setProdutos] =
    useState([]);

const [idEditar, setIdEditar] =
    useState(null);

const [nome, setNome] =
    useState("");

const [descricao, setDescricao] =
    useState("");

const [preco, setPreco] =
    useState("");

useEffect(() => {
    listarProdutos();
}, []);

async function listarProdutos() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        const response =
            await api.get(
                "/Produto/Get_AllProdutos",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        setProdutos(
            response.data
        );

    } catch {

        alert(
            "Erro ao carregar produtos"
        );
    }
}

async function salvarProduto() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        const dados = {
            nome,
            descricao,
            preco:
                Number(
                    preco
                )
        };

        if (idEditar) {

            await api.put(
                `/Produto/Update_Produto?codigo=${idEditar}`,
                dados,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        } else {

            await api.post(
                "/Produto/Create_Produto",
                dados,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );
        }

        limpar();

        listarProdutos();

    } catch {

        alert(
            "Erro ao salvar"
        );
    }
}

function editarProduto(produto) {

    setIdEditar(
        produto.id
    );

    setNome(
        produto.nome
    );

    setDescricao(
        produto.descricao
    );

    setPreco(
        produto.preco
    );
}

async function excluirProduto(id) {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        await api.delete(
            `/Produto/Delete_Produto?codigo=${id}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        listarProdutos();

    } catch {

        alert(
            "Erro ao excluir"
        );
    }
}

function limpar() {

    setIdEditar(
        null
    );

    setNome("");

    setDescricao("");

    setPreco("");
}

return (

    <div className="container">

        <h1>
            Produtos
        </h1>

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
                placeholder="Descrição"
                value={descricao}
                onChange={(e) =>
                    setDescricao(
                        e.target.value
                    )
                }
            />

            <input
                placeholder="Preço"
                value={preco}
                onChange={(e) =>
                    setPreco(
                        e.target.value
                    )
                }
            />

            <button
                onClick={
                    salvarProduto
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

                    <th>Descrição</th>

                    <th>Preço</th>

                    <th>Ações</th>

                </tr>

            </thead>

            <tbody>

                {
                    produtos.map(
                        (
                            produto
                        ) => (

                            <tr
                                key={
                                    produto.id
                                }
                            >

                                <td>
                                    {
                                        produto.nome
                                    }
                                </td>

                                <td>
                                    {
                                        produto.descricao
                                    }
                                </td>

                                <td>
                                    R$
                                    {
                                        produto.preco
                                    }
                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            editarProduto(
                                                produto
                                            )
                                        }
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() =>
                                            excluirProduto(
                                                produto.id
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

export default Produtos;
