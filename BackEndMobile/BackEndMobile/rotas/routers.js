const express = require('express');
const router = express.Router(); 
const controllerSenai = require('../controllers/controllerSenai');


router.post('/login', controllerSenai.loginUsuario); // rota de login
router.post('/cadastrar', controllerSenai.cadastrarUsuario); // rota de cadastro
router.post('/cadastrarHabito', controllerSenai.cadastrarHabito); // rota de cadastro habito
router.get('/habitos/:usuario_id', controllerSenai.listarHabitoPorIDUsuario);//listar habitos por usuario id
router.get('/habitos', controllerSenai.listarTodosHabitos);
router.get('/habitosID/:id', controllerSenai.listarHabitoID);
router.patch('/atualizar/:id', controllerSenai.atualizarHabito);
router.delete('/deletarHabito/:id', controllerSenai.deletarHabito);//  deletar habito


router.put("/usuarios/:id/perfil", controllerSenai.atualizarPerfilUsuario);//  atualizar perfil do usuario
router.put('/usuario/redefinir-senha', controllerSenai.redefinirSenha);






module.exports = router;
