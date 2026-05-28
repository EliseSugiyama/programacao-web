const express = require('express'); //instancia do express

const router = express.Router(); //modulariza as rotas

const db = require('../db'); //conecta com o banco de dados

//criar as rotas

//cadastrar usuário:
//POST --> INSERT
router.post('/cadastrar', (req, res) => {//caminho > api/users/cadastrar
    const {nome, email} = req.body; 

    db.query('insert into users (nome, email) values (?, ?)', [nome, email], 
        (err, result) =>{
            if(err) return res.status(500).send(err);
            res.status(201).json({id:result.insertId, nome, email});
        }
    )
});

//editar usuário
router.get('/editar', (req, res) => {//caminho > api/users/editar
    db.query('select * from users', (err, results) => {
        if(err) return res.status(500).send(err);
        res.json(results);
    })
})

//listar todos os usuários
//excluir o usuário
router.delete('/:id', (req, res) => {//caminho > api/users/deletar
    const {id} = req.params;

    db.query('delete from users where id = ?', [id]),
        (err, result)=>{    
            if(err) return res.status(500).send(err);
            res.sendStatus(204);
}
})

module.exports = router;