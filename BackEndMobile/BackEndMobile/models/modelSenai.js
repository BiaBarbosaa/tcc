const executeQuery = require('../services/query');
const modelSenai = {

    //cadastrar user
    cadastrar: async (nome, email, senha, sexo) => {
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
    login: async (email, senha) => {
        try {
            const result = await executeQuery(
                "SELECT * FROM cadastrar_usuario WHERE email = ? AND senha = ?",
                [email, senha]
            );
            return result; // retorna um array, vazio se não achar usuário
        } catch (error) {
            throw error;
        }
    },
    // cadastrar habito
// cadastrar: async (usuario_id, titulo, frequencia) => {
//         try {

//             const result = await executeQuery(
//                 "INSERT INTO  cadastrar_habito (usuario_id, titulo, frequencia) VALUES (?, ?, ?)",
//                 [usuario_id, titulo, frequencia]
//             );

//             return result;

//         } catch (error) {
//             throw error;
//         }
//     },
    

   


    
    

    //Listar
    listar: async () => {

        try {

            const result = await executeQuery("SELECT id,nome, tempo_preparo, ingredientes, modo_preparo FROM receita")
            return result;
        }
        catch (error) {
            throw error;
        }
    },

    //Listar usuário por ID
    listarPorID: async (id) => {
        return await executeQuery('SELECT id FROM receita WHERE id=?', [id]);
    },

    //Atualizar
    atualizar: async (nome, tempo_preparo, ingredientes, modo_preparo, id) => {
        try {
            const result = await executeQuery("UPDATE receita SET  nome=?, tempo_preparo=?, ingredientes=?, modo_preparo=? WHERE id=?",
                [nome, tempo_preparo, ingredientes, modo_preparo,id])
            return result;
        } catch (error) {
            throw error;
        }
    },

    //Deletar
    deletar: async (id) => {
        const result = await executeQuery("DELETE FROM receita WHERE id=?", [id])
        return result;

    },
};

module.exports = modelSenai;
