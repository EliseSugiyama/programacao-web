const express = require('express'); //instancia do express

const router = express.Router(); //modulariza as rotas

const db = require('../db'); //conecta com o banco de dados

//criar as rotas
//cadastrar usuário
//POST --> INSERT
router.post('/cadastrar', (req, res)=>{ //caminho> /api/users/
    const {nome, email} = req.body;

    db.query('insert into users (nome, email) values (?, ?)', [nome, email],
        (err, result) =>{
            if(err) return res.status(500).send(err);
            res.status(201).json({id:result.insertId, nome, email});
        }
    )
});


//listar todos os usuários
router.get('/listar', (req, res)=>{
    db.query('select * from users', (err, results) =>{
        if(err) return res.status(500).send(err);
        res.json(results);
    });
});

//editar usuário
router.put('/editar/:id', (req, res) => {
    //extrair os dados
    const {nome, email} = req.body;
    const {id} = req.params;

    //executar a instrução SQL
    db.query('UPDATE users SET nome = ?, email = ? WHERE id = ?', [nome, email, id], (err) =>{
        if(err) return res.status(500).send(err);
        res.json({id, nome, email});
    });
});


//excluir o usuário
router.delete('/excluir/:id', (req, res)=>{
    const {id} = req.params;
    db.query('delete from users where id = ?', [id],
        (err) =>{
           if(err) return res.status(500).send(err);
           res.sendStatus(204); 
        }
    )
})


module.exports = router;