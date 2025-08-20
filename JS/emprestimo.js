app.post('/emprestimo', (req, res) => {
    const { usuario_id, livro_id } = req.body;

    if (!usuario_id || !livro_id) {
        return res.status(400).json({ erro: "ID do usuário e ID do livro são obrigatórios" });
    }

    db.query(
        'INSERT INTO emprestimo (usuario_id, livro_id, status) VALUES (?, ?, "Ativo")',
        [usuario_id, livro_id],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err.message });
            res.status(201).json({ 
                id: result.insertId, 
                usuario_id, 
                livro_id, 
                status: "Ativo" 
            });
        }
    );
});