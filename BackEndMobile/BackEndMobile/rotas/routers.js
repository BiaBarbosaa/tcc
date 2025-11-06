const express = require('express');
const router = express.Router(); // cria um router
const controllerSenai = require('../controllers/controllerSenai');

// rota de login
router.post('/login', controllerSenai.loginUsuario);
// rota de cadastro
router.post('/cadastrar', controllerSenai.cadastrarUsuario);
// rota de cadastro habito
// router.post('/cadastrarHabito', controllerSenai.cadastrarHabito);

// listar receita
router.get('/listar', controllerSenai.listarReceita);

// atualizar receita
router.put('/atualizar/:id', controllerSenai.atualizar);

//  deletar receita
router.delete('/deletar/:id', controllerSenai.deletar);

module.exports = router;
