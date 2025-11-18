const bcrypt = require("bcrypt");
const modelSenai = require("../models/modelSenai");

const controllerSenai = {

    // cadastrar user
    cadastrarUsuario: async (req, res) => {
        const { nome, email, senha, sexo } = req.body;

        try {
            const saltRounds = 10;
            const senhaCriptografada = await bcrypt.hash(senha, saltRounds);

            const resultado = await modelSenai.cadastrarUsuario(
                nome,
                email,
                senhaCriptografada,
                sexo
            );

            if (resultado.affectedRows > 0) {
                res.status(201).json({ msg: "Usuário cadastrado com sucesso" });
            } else {
                res.status(400).json({ msg: "Falha ao realizar o cadastro" });
            }
        } catch (erro) {
            console.error("Erro ao cadastrar usuário:", erro);
            res.status(500).json({ error: "Erro ao tentar cadastrar usuário" });
        }
    },

    // login
    loginUsuario: async (req, res) => {
        const { email, senha } = req.body;

        try {
            const usuario = await modelSenai.loginUsuario(email);

            if (usuario.length === 0) {
                return res.status(401).json({ msg: "Email ou senha incorretos" });
            }

            const senhaValida = await bcrypt.compare(
                senha,
                usuario[0].senha
            );

            if (!senhaValida) {
                return res.status(401).json({ msg: "Email ou senha incorretos" });
            }

            res.status(200).json({
                msg: "Login realizado com sucesso!",
                usuario: usuario[0],
            });

        } catch (erro) {
            console.error("Erro no login:", erro);
            res.status(500).json({ error: "Erro ao tentar realizar login" });
        }
    },

    // cadastrar habito
    cadastrarHabito: async (req, res) => {
        const { usuario_id, titulo, frequencia } = req.body;

        try {
            const resultado = await modelSenai.cadastrarHabito(usuario_id, titulo, frequencia);

            if (resultado.affectedRows > 0) {
                res.status(201).json({ msg: "habito cadastrada com sucesso" });
            } else {
                res.status(400).json({ msg: "Falha ao realizar o cadastro" });
            }
        } catch (erro) {
            console.error("Erro ao cadastrar hábito:", erro);
            res.status(500).json({ error: 'Erro ao tentar cadastrar hábito' });
        }
    },


    // listar habitos por usuario id
    listarHabitoPorIDUsuario: async (req, res) => {
        const { usuario_id } = req.params;

        try {
            const habitos = await modelSenai.listarHabitoPorIDUsuario(usuario_id);
            res.status(200).json(habitos);
        } catch (erro) {
            console.error('Erro ao listar hábitos:', erro);
            res.status(500).json({ error: "Erro ao obter a lista de hábitos" });
        }
    },

    // listar todos os hábitos
    listarTodosHabitos: async (req, res) => {
        try {
            const habitos = await modelSenai.listarTodosHabitos();
            res.status(200).json(habitos);
        } catch (erro) {
            console.error('Erro ao listar hábitos:', erro);
            res.status(500).json({ error: "Erro ao obter lista de hábitos" });
        }
    },

    // listar habito por ID
    listarHabitoID: async (req, res) => {
        const { id } = req.params;

        try {
            const habitos = await modelSenai.listarHabitoID(id);
            res.status(200).json(habitos);
        } catch (erro) {
            console.error('Erro ao listar hábito:', erro);
            res.status(500).json({ error: "Erro ao obter o hábito" });
        }
    },

    // atualizar habito
    atualizarHabito: async (req, res) => {
        const { titulo, frequencia } = req.body;

        try {
            const consulta = await modelSenai.listarHabitoID(req.params.id);

            if (consulta.length > 0) {
                await modelSenai.atualizarHabito(titulo, frequencia, req.params.id);
                res.status(200).json({ msg: "Dados atualizados com sucesso!!!" });
            } else {
                res.status(404).json({ msg: `O ID ${req.params.id} não existe na base de dados` });
            }
        } catch (erro) {
            console.log(erro);
            res.status(500).json({ error: 'Erro ao tentar atualizar' });
        }
    },

    // deletar habito
    deletarHabito: async (req, res) => {
        try {
            const consulta = await modelSenai.listarHabitoID(req.params.id);

            if (consulta.length > 0) {
                const resultado = await modelSenai.deletarHabito(req.params.id);

                if (resultado.affectedRows > 0) {
                    res.status(204).end();
                } else {
                    res.status(404).json({ msg: "Erro ao deletar o hábito" });
                }
            } else {
                res.status(404).json({ msg: "O ID não existe na base de dados" });
            }
        } catch (erro) {
            console.log(erro);
            res.status(500).json({ error: 'Erro ao tentar deletar' });
        }
    },

    // atualizar perfil
    atualizarPerfilUsuario: async (req, res) => {
        const { nome, email, senha } = req.body;
        const { id } = req.params;

        try {
            // busca pelo ID do usuário
            const usuario = await modelSenai.listarUsuarioID(id);

            if (usuario.length === 0) {
                return res.status(404).json({ msg: "Usuário não encontrado" });
            }

            let senhaCriptografada = usuario[0].senha;

            if (senha) {
                const saltRounds = 10;
                senhaCriptografada = await bcrypt.hash(senha, saltRounds);
            }

            const resultado = await modelSenai.atualizarPerfilUsuario(
                id,
                nome,
                email,
                senhaCriptografada
            );

            if (resultado.affectedRows > 0) {
                res.status(200).json({ msg: "Perfil atualizado com sucesso!" });
            } else {
                res.status(400).json({ msg: "Nenhuma alteração realizada" });
            }

        } catch (erro) {
            console.error("Erro ao atualizar perfil:", erro);
            res.status(500).json({ error: "Erro ao tentar atualizar perfil" });
        }
    },

    // redefinir senha
    redefinirSenha: async (req, res) => {
        const { email, novaSenha } = req.body;

        try {
            const usuario = await modelSenai.loginUsuario(email);

            if (usuario.length === 0) {
                return res.status(404).json({ msg: "Usuário não encontrado" });
            }

            const saltRounds = 10;
            const novaSenhaCriptografada = await bcrypt.hash(novaSenha, saltRounds);

            const resultado = await modelSenai.atualizarPerfilUsuario(
                usuario[0].id,
                usuario[0].nome,
                usuario[0].email,
                novaSenhaCriptografada
            );

            if (resultado.affectedRows > 0) {
                res.status(200).json({ msg: "Senha redefinida com sucesso!" });
            } else {
                res.status(400).json({ msg: "Não foi possível redefinir a senha" });
            }

        } catch (erro) {
            console.error("Erro ao redefinir senha:", erro);
            res.status(500).json({ error: "Erro ao tentar redefinir a senha" });
        }
    }

};

module.exports = controllerSenai;
