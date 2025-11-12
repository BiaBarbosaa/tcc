const executeQuery = require('../services/query');
const modelSenai = {

    //cadastrar user
    cadastrarUsuario: async (nome, email, senha, sexo) => {
        try {

            const result = await executeQuery(
                "INSERT INTO  cadastrar_usuario (nome, email, senha, sexo) VALUES (?, ?, ?, ?)",
                [nome, email, senha, sexo]
            );

            return result;

        } catch (error) {
            throw error;
        }
    },
    // Login
    loginUsuario: async (email) => {
        try {
            const result = await executeQuery(
                "SELECT * FROM cadastrar_usuario WHERE email = ?",
                [email]
            );
            return result;
        } catch (error) {
            throw error;
        }
    },
    // cadastrar habito
    cadastrarHabito: async (usuario_id, titulo, frequencia) => {
        try {

            const result = await executeQuery(
                "INSERT INTO  cadastrar_habito (usuario_id, titulo, frequencia) VALUES (?, ?, ?)",
                [usuario_id, titulo, frequencia]
            );

            return result;

        } catch (error) {
            throw error;
        }
    },

    // listar habitos por usuario id
    listarHabitoPorIDUsuario: async (usuario_id) => {
        try {
            const result = await executeQuery(
                'SELECT id, titulo, frequencia FROM cadastrar_habito WHERE usuario_id = ?',
                [usuario_id]
            );
            return result;
        } catch (error) {
            throw error;
        }
    },

    // listar todos os hábitos
    listarTodosHabitos: async () => {
        try {
            const result = await executeQuery(
                "SELECT id, usuario_id, titulo, frequencia FROM cadastrar_habito"
            );
            return result;
        } catch (error) {
            throw error;
        }
    },

    //Listar habito por ID
    listarHabitoID: async (id) => {
        return await executeQuery('SELECT * FROM cadastrar_habito WHERE id=?', [id]);
    },

    //Atualizar habito
    atualizarHabito: async (titulo, frequencia, id) => {
        try {
            const result = await executeQuery("UPDATE cadastrar_habito SET  titulo=?, frequencia=? WHERE id=?",
                [titulo, frequencia, id])
            return result;
        } catch (error) {
            throw error;
        }
    },

    //Deletar habito
    deletarHabito: async (id) => {
        const result = await executeQuery("DELETE FROM cadastrar_habito WHERE id=?", [id])
        return result;

    },

    // listar usuário por ID
    listarUsuarioPorID: async (id) => {
        try {
            const result = await executeQuery("SELECT * FROM cadastrar_usuario WHERE id = ?", [id]);
            return result;
        } catch (error) {
            throw error;
        }
    },

    // atualizar perfil do usuário
    atualizarPerfilUsuario: async (id, nome, email, senha) => {
        try {
            const result = await executeQuery(
                "UPDATE cadastrar_usuario SET nome = ?, email = ?, senha = ? WHERE id = ?",
                [nome, email, senha, id]
            );
            return result;
        } catch (error) {
            throw error;
        }
    },



};

module.exports = modelSenai;
