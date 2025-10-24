import bcrypt from "bcrypt"
import { usuarioModel } from "./usuarioModel.js";
import { createUserToken } from "../../shared/functions/createUserToken.js";

export async function criarUsuario(request, response, next) {
    const { nome, email, senha, verificarSenha } = request.body

    try {
        if (!nome) {
            const err = new Error("Campo nome é obrigatório");
            err.statusCode = 400;
            throw err;
        }
        if (!email) {
            const err = new Error("Campo email é obrigatório");
            err.statusCode = 400;
            throw err;
        }
        if (!senha) {
            const err = new Error("Campo senha é obrigatório");
            err.statusCode = 400;
            throw err;
        }
        if (!verificarSenha) {
            const err = new Error("Campo verificarSenha é obrigatório");
            err.statusCode = 400;
            throw err;
        }

        if (senha !== verificarSenha) {
            const err = new Error("Campo senha e verificar senha devem ser iguais");
            err.statusCode = 400;
            throw err;
        }

        //Criptografia da SENHA  
        const salt = bcrypt.genSaltSync(12)
        const passwordHash = bcrypt.hashSync(senha, salt);

        const novoUsuario = await usuarioModel.create({ nome, email, senha: passwordHash })

        createUserToken(novoUsuario, request, response)

    } catch (error) {
        next(error)
    }
}