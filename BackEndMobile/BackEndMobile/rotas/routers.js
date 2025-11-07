const express = require('express');
const router = express.Router(); 
const controllerSenai = require('../controllers/controllerSenai');


router.post('/login', controllerSenai.loginUsuario); // rota de login
router.post('/cadastrar', controllerSenai.cadastrarUsuario); // rota de cadastro
router.post('/cadastrarHabito', controllerSenai.cadastrarHabito); // rota de cadastro habito
router.get('/habitos/:usuario_id', controllerSenai.listarHabitoPorIDUsuario);//listar habitos por usuario id
router.get('/habitos', controllerSenai.listarTodosHabitos);
router.get('/habitosID/:id', controllerSenai.listarHabitoID);
router.put('/atualizar/:id', controllerSenai.atualizarHabito);// atualizar habito
router.delete('/deletarHabito/:id', controllerSenai.deletarHabito);//  deletar habito



module.exports = router;
