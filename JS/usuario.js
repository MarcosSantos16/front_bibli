document.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nome = document.querySelector('input[placeholder="Nome de usuário"]').value;
    const email = document.querySelector('input[placeholder="Email"]').value;

    if (!nome.trim() || !email.trim()) {
        alert('Preencha todos os campos!');
        return;
    }

    try {
        const res = await fetch('http://localhost:3000/usuario', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, email })
        });

        const data = await res.json();
        
        if (!res.ok) {
            throw new Error(data.erro || 'Erro ao cadastrar usuário');
        }
        
        alert(`Usuário ${data.nome} cadastrado com ID: ${data.id}`);
        document.querySelector('form').reset();
        
    } catch (error) {
        console.error('Erro:', error);
        alert(`Falha no cadastro: ${error.message}`);
    }
});