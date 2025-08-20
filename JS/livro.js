document.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.querySelector('input[placeholder="Título"]').value;
    const autor = document.querySelector('input[placeholder="Autor"]').value;
    const categoria = document.querySelector('input[placeholder="Categoria"]').value;
    const ano_publicacao = document.querySelector('input[placeholder="Ano de publicação"]').value;

    if (!titulo || !autor || !categoria || !ano_publicacao) {
        alert('Preencha todos os campos!');
        return;
    }

    const res = await fetch('http://localhost:3000/livro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo, autor, categoria, ano_publicacao })
    });

    if (res.ok) {
        alert('Livro cadastrado com sucesso!');
    } else {
        alert('Erro ao cadastrar livro!');
    }
});