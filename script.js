const API = "http://localhost:3000";

// Funções para Livros
async function carregarLivros() {
  const res = await fetch(`${API}/livros`);
  const livros = await res.json();
  const lista = document.getElementById("listaLivros");
  lista.innerHTML = livros.map(l => 
    `<li>${l.titulo} - ${l.autor} (${l.categoria}, ${l.ano_publicacao})</li>`
  ).join('');
}

async function cadastrarLivro() {
  const dados = {
    titulo: document.getElementById("tituloLivro").value,
    autor: document.getElementById("autorLivro").value,
    categoria: document.getElementById("categoriaLivro").value,
    ano_publicacao: document.getElementById("anoLivro").value
  };

  if (Object.values(dados).some(v => !v)) {
    alert("Preencha todos os campos!");
    return;
  }

  await fetch(`${API}/livros`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });

  document.querySelectorAll('#formLivros input').forEach(i => i.value = '');
  carregarLivros();
}

async function carregarUsuarios() {
  const res = await fetch(`${API}/usuarios`);
  const usuarios = await res.json();
  document.getElementById("listaUsuarios").innerHTML = usuarios.map(u => 
    `<li>${u.nome} (${u.email})</li>`
  ).join('');
}

async function cadastrarUsuario() {
  const dados = {
    nome: document.getElementById("nomeUsuario").value,
    email: document.getElementById("emailUsuario").value
  };

  if (!dados.nome || !dados.email) {
    alert("Preencha todos os campos!");
    return;
  }

  await fetch(`${API}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });

  document.getElementById("nomeUsuario").value = "";
  document.getElementById("emailUsuario").value = "";
  carregarUsuarios();
}

document.addEventListener('DOMContentLoaded', () => {
  carregarLivros();
  carregarUsuarios();
});