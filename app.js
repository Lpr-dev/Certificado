import { Usuario } from "./classes.js";
import { BASE_URL, api } from "./utils.js";

// Quando a página carrega
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("form").addEventListener("submit", cadastrar);
    listar();
});

// =============================
//  Cadastrar
// =============================
async function cadastrar(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nome || !email) return alert("Preencha tudo!");

    const novoUsuario = new Usuario(nome, email);

    await api(BASE_URL, "POST", novoUsuario);

    e.target.reset();
    listar();
}

// =============================
//  Listar
// =============================
async function listar() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "<p>Carregando...</p>";

    const usuarios = await api(BASE_URL);

    lista.innerHTML = "";

    usuarios.forEach((u) => {
        const div = document.createElement("div");
        div.className = "user-card";

        div.innerHTML = `
            <p><strong>Nome:</strong> ${u.nome}</p>
            <p><strong>Email:</strong> ${u.email}</p>
            <button class="editar" data-id="${u._id}">Editar</button>
            <button class="deletar" data-id="${u._id}">Excluir</button>
        `;

        // Eventos
        div.querySelector(".editar").addEventListener("click", () => editar(u._id));
        div.querySelector(".deletar").addEventListener("click", () => remover(u._id));

        lista.appendChild(div);
    });
}

// =============================
//  Excluir
// =============================
async function remover(id) {
    await api(`${BASE_URL}/${id}`, "DELETE");
    listar();
}

// =============================
//  Editar
// =============================
async function editar(id) {
    const dados = await api(`${BASE_URL}/${id}`);

    const nome = prompt("Novo nome:", dados.nome);
    const email = prompt("Novo e-mail:", dados.email);

    if (!nome || !email) return;

    const editado = new Usuario(nome, email);

    await api(`${BASE_URL}/${id}`, "PUT", editado);

    listar();
}
