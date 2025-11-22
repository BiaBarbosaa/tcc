const express = require('express');
const router = express.Router();
const controllerSenai = require('../controllers/controllerSenai');

router.post('/cadastrar', controllerSenai.cadastrarUsuario); // cadastro de usuario
router.post('/login', controllerSenai.loginUsuario); // login

router.post('/cadastrarHabito', controllerSenai.cadastrarHabito); // cadastro habito
router.get('/habitos/:usuario_id', controllerSenai.listarHabitoPorIDUsuario); // listar habitos por usuario id
router.get('/habitos', controllerSenai.listarTodosHabitos); // listar todos os habitos
router.get('/habitosID/:id', controllerSenai.listarHabitoID); // listar habito por id

router.put('/atualizarHabito/:id', controllerSenai.atualizarHabito); // atualizar habito
router.delete('/deletarHabito/:id', controllerSenai.deletarHabito); // deletar habito

router.put("/usuarios/:id/perfil", controllerSenai.atualizarPerfilUsuario); // atualizar perfil
router.put('/usuario/redefinir-senha', controllerSenai.redefinirSenha); // redefinir senha

router.get('/usuarios/:id', controllerSenai.listarUsuarioPorID); // buscar usuário por ID

module.exports = router;