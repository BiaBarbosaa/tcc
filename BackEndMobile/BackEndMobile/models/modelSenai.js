const executeQuery = require('../services/query');

const modelSenai = {

    // CADASTRAR USUÁRIO
    cadastrarUsuario: async (nome, email, senha, sexo) => {
        try {

            const result = await executeQuery(
                "INSERT INTO cadastrar_usuario (nome, email, senha, sexo) VALUES (?, ?, ?, ?)",
                [nome, email, senha, sexo]
            );

            return result;

        } catch (error) {
            throw error;
        }
    },

    // LOGIN
    loginUsuario: async (email) => {
        try {
            return await executeQuery(
                "SELECT * FROM cadastrar_usuario WHERE email = ?",
                [email]
            );
        } catch (error) {
            throw error;
        }
    },

    // CADASTRAR HÁBITO
    cadastrarHabito: async (usuario_id, titulo, frequencia, icone) => {
        return await executeQuery(
            "INSERT INTO cadastrar_habito (usuario_id, titulo, frequencia, icone) VALUES (?, ?, ?, ?)",
            [usuario_id, titulo, frequencia, icone]
        );
    },

// LISTAR HÁBITOS POR USUÁRIO
listarHabitoPorIDUsuario: async (usuario_id) => {
    try {
        // busca todos os hábitos do usuário
        const habitos = await executeQuery(
            "SELECT * FROM cadastrar_habito WHERE usuario_id = ?",
            [usuario_id]
        );

        // busca os dias personalizados para cada hábito
        for (let h of habitos) {
            if (h.frequencia === 'personalizado') {
                const dias = await executeQuery(
                    "SELECT dia_semana FROM habito_dias WHERE habito_id = ?",
                    [h.id]
                );
                h.dias = dias.map(d => d.dia_semana);
            }
        }

        return habitos;
    } catch (error) {
        throw error;
    }
},

    // LISTAR TODOS OS HÁBITOS
    listarTodosHabitos: async () => {
        try {
            return await executeQuery(
                "SELECT id, usuario_id, titulo, frequencia, icone FROM cadastrar_habito"
            );
        } catch (error) {
            throw error;
        }
    },

    // LISTAR HÁBITO POR ID (correto)
    listarHabitoID: async (id) => {
        return await executeQuery(
            'SELECT id, titulo, frequencia, icone FROM cadastrar_habito WHERE id = ?',
            [id]
        );
    },

    // LISTAR USUÁRIO POR ID — (CORRIGIDO & ESSENCIAL PARA O PERFIL)
    listarUsuarioID: async (id) => {
        return await executeQuery(
            'SELECT id, nome, email, sexo FROM cadastrar_usuario WHERE id = ?',
            [id]
        );
    },

    // ATUALIZAR HÁBITO
   // ATUALIZAR HÁBITO
atualizarHabito: async (titulo, frequencia, icone, id) => {
    try {
        return await executeQuery(
            "UPDATE cadastrar_habito SET titulo = ?, frequencia = ?, icone = ? WHERE id = ?",
            [titulo, frequencia, icone, id]
        );
    } catch (error) {
        throw error;
    }
},

    // DELETAR HÁBITO
    deletarHabito: async (id) => {
        return await executeQuery(
            "DELETE FROM cadastrar_habito WHERE id = ?",
            [id]
        );
    },

    // ATUALIZAR PERFIL DO USUÁRIO
    atualizarPerfilUsuario: async (id, nome, email, senha) => {
        try {
            return await executeQuery(
                "UPDATE cadastrar_usuario SET nome = ?, email = ?, senha = ? WHERE id = ?",
                [nome, email, senha, id]
            );
        } catch (error) {
            throw error;
        }
    },
    inserirDiaPersonalizado: async (habito_id, dia_semana) => {
    return await executeQuery(
        "INSERT INTO habito_dias (habito_id, dia_semana) VALUES (?, ?)",
        [habito_id, dia_semana]
    );
},

};

module.exports = modelSenai;