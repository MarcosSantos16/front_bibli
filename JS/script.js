const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); 

const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'biblioteca',
    port: 3306
});


db.connect(err => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err);
        process.exit(1);
    }
    console.log('Conectado ao MySQL');
});


app.post('/usuario', (req, res) => {
    const { nome, email } = req.body;
    if (!nome || !email) {
        return res.status(400).json({ erro: "Nome e email são obrigatórios" });
    }
    db.query('INSERT INTO usuario (nome, email) VALUES (?, ?)', [nome, email], (err, result) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.status(201).json({ id: result.insertId, nome, email });
    });
});

app.get('/usuario', (req, res) => { 
    db.query('SELECT * FROM usuario', (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(results);
    });
});


app.post('/emprestimo', (req, res) => {
    const { usuario_id, livro_id, data_emprestimo, data_devolucao } = req.body;
    
    if (!usuario_id || !livro_id || !data_emprestimo || !data_devolucao) {
        return res.status(400).json({ erro: "Todos os campos são obrigatórios" });
    }
    
    if (new Date(data_devolucao) <= new Date(data_emprestimo)) {
        return res.status(400).json({ erro: "Data de devolução deve ser posterior à data de empréstimo" });
    }

    db.query(
        'INSERT INTO emprestimo (usuario_id, livro_id, data_emprestimo, data_devolucao, status) VALUES (?, ?, ?, ?, "Ativo")',
        [usuario_id, livro_id, data_emprestimo, data_devolucao],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err.message });
            res.status(201).json({ 
                id: result.insertId, 
                usuario_id, 
                livro_id, 
                data_emprestimo, 
                data_devolucao, 
                status: "Ativo" 
            });
        }
    );
});

app.listen(3000, () => console.log('Servidor rodando na porta http://localhost:3000'));