const bcrypt = require("bcrypt");
const modelSenai = require("../models/modelSenai");

const controllerSenai = {

    // cadastrar user
    cadastrarUsuario: async (req, res) => {
        const { nome, email, senha, sexo } = req.body;

        try {
            const senhaCriptografada = await bcrypt.hash(senha, 10);

            const resultado = await modelSenai.cadastrarUsuario(
                nome, email, senhaCriptografada, sexo
            );

            if (resultado.affectedRows > 0) {
                return res.status(201).json({ msg: "Usuário cadastrado com sucesso" });
            }

            res.status(400).json({ msg: "Falha ao realizar o cadastro" });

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

            const senhaValida = await bcrypt.compare(senha, usuario[0].senha);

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
    const { usuario_id, titulo, frequencia, icone, dias } = req.body;

    try {
        const result = await modelSenai.cadastrarHabito(
            usuario_id, titulo, frequencia, icone
        );

        const habito_id = result.insertId;

        // Se for personalizado, salva os dias
        if (frequencia === "personalizado" && dias && dias.length > 0) {
            for (const dia of dias) {
                await modelSenai.inserirDiaPersonalizado(habito_id, dia);
            }
        }

        res.status(201).json({ msg: "Hábito cadastrado com sucesso" });

    } catch (erro) {
        console.error("Erro ao cadastrar hábito:", erro);
        res.status(500).json({ error: "Erro ao tentar cadastrar hábito" });
    }
},

    // listar habitos por usuario
  listarHabitoPorIDUsuario: async (req, res) => {
    const { usuario_id } = req.params;

    try {
        const habitos = await modelSenai.listarHabitoPorIDUsuario(usuario_id);

        console.log("HÁBITOS RETORNADOS PARA O FRONT:", habitos); // ❤️ AQUI

        res.status(200).json(habitos);

    } catch (erro) {
        console.error("Erro ao listar hábitos:", erro);
        res.status(500).json({ error: "Erro ao listar hábitos do usuário" });
    }
},

    // listar todos
    listarTodosHabitos: async (req, res) => {
        try {
            const habitos = await modelSenai.listarTodosHabitos();
            res.status(200).json(habitos);
        } catch (erro) {
            console.error("Erro ao listar hábitos:", erro);
            res.status(500).json({ error: "Erro ao obter lista de hábitos" });
        }
    },

    // listar por id
    listarHabitoID: async (req, res) => {
        const { id } = req.params;

        try {
            const habito = await modelSenai.listarHabitoID(id);
            res.status(200).json(habito);

        } catch (erro) {
            console.error("Erro ao buscar hábito:", erro);
            res.status(500).json({ error: "Erro ao buscar hábito" });
        }
    },

    // atualizar
   // atualizar
atualizarHabito: async (req, res) => {
    const { titulo, frequencia, icone, dias } = req.body; // adiciona icone e dias
    const { id } = req.params;

    try {
        const existe = await modelSenai.listarHabitoID(id);

        if (existe.length === 0) {
            return res.status(404).json({ msg: `O ID ${id} não existe` });
        }

        // Atualiza título, frequência e ícone
        await modelSenai.atualizarHabito(titulo, frequencia, icone, id);

        // Atualiza dias personalizados
        if (frequencia === "personalizado") {
            // Remove dias antigos
            await modelSenai.deletarDiasHabito(id);
            // Insere os novos
            if (dias && dias.length > 0) {
                for (const dia of dias) {
                    await modelSenai.inserirDiaPersonalizado(id, dia);
                }
            }
        }

        res.status(200).json({ msg: "Dados atualizados com sucesso!" });

    } catch (erro) {
        console.error("Erro ao atualizar hábito:", erro);
        res.status(500).json({ error: "Erro ao tentar atualizar" });
    }
},

    // deletar
    deletarHabito: async (req, res) => {
        const { id } = req.params;

        try {
            const existe = await modelSenai.listarHabitoID(id);

            if (existe.length === 0) {
                return res.status(404).json({ msg: "O ID não existe" });
            }

            const resultado = await modelSenai.deletarHabito(id);

            if (resultado.affectedRows > 0) {
                return res.status(204).end();
            }

            res.status(400).json({ msg: "Erro ao deletar hábito" });

        } catch (erro) {
            console.error("Erro ao deletar hábito:", erro);
            res.status(500).json({ error: "Erro ao tentar deletar" });
        }
    },

    // atualizar perfil
    atualizarPerfilUsuario: async (req, res) => {
        const { nome, email, senha } = req.body;
        const { id } = req.params;

        try {
            const usuario = await modelSenai.listarUsuarioID(id);

            if (usuario.length === 0) {
                return res.status(404).json({ msg: "Usuário não encontrado" });
            }

            let senhaFinal = usuario[0].senha;

            if (senha) senhaFinal = await bcrypt.hash(senha, 10);

            const result = await modelSenai.atualizarPerfilUsuario(id, nome, email, senhaFinal);

            if (result.affectedRows > 0) {
                return res.status(200).json({ msg: "Perfil atualizado com sucesso!" });
            }

            res.status(400).json({ msg: "Nenhuma alteração realizada" });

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

            if (!usuario.length) {
                return res.status(404).json({ msg: "Usuário não encontrado" });
            }

            const senhaHash = await bcrypt.hash(novaSenha, 10);

            const result = await modelSenai.atualizarPerfilUsuario(
                usuario[0].id,
                usuario[0].nome,
                usuario[0].email,
                senhaHash
            );

            if (result.affectedRows > 0) {
                return res.status(200).json({ msg: "Senha redefinida com sucesso!" });
            }

            res.status(400).json({ msg: "Falha ao redefinir senha" });

        } catch (erro) {
            console.error("Erro ao redefinir senha:", erro);
            res.status(500).json({ error: "Erro ao redefinir senha" });
        }
    },
// Listar usuário por ID
listarUsuarioPorID: async (req, res) => {
    const { id } = req.params;
    try {
        const usuario = await modelSenai.listarUsuarioID(id);

        if (!usuario.length) {
            return res.status(404).json({ msg: "Usuário não encontrado" });
        }

        res.status(200).json(usuario[0]);
    } catch (erro) {
        console.error("Erro ao buscar usuário:", erro);
        res.status(500).json({ error: "Erro ao buscar usuário" });
    }
},
};

module.exports = controllerSenai;
