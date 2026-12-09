const jwt = require("jsonwebtoken");
const usuariosModel = require("../models/usuariosModel");
const {criptografar} = require("../utils/crypto/criptografia");
const {gerarHashSenha, verificarHashSenha} = require("../utils/crypto/hash");

async function cadastrar(req, res) {
    try {
            const {cpf, nomeCompleto, dataAniversario, email, telefone, senha} = req.body;
            const {salt, hash} = await gerarHashSenha(senha);
            const {iv: cpfIv, tag: cpfTag, valorCriptografado: cpfCriptografado} = criptografar(cpf);  


    
           const id = await usuariosModel.criar({
                cpf: cpfCriptografado,
                cpfIv,
                cpfTag,
                nomeCompleto,
                dataAniversario,
                email,
                telefone,
                senhaHash: hash,
                senhaSalt: salt
            });
    
            return res.status(201).json({
                mensagem: "Usuário criado com sucesso",
                usuario: {
                    id,
                    nomeCompleto: nomeCompleto,
                    email: email,
                    tipo: "usuario"
                }
            });
        } catch(error) {
            console.error("Erro ao cadastrar usuário:\n", error);

            if (error.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    error: "E-mail ou CPF já cadastrado"
                });
            }
            return res.status(500).json({
                error: "Erro interno ao cadastrar usuário"
            });
        };


};

async function login(req, res) {
    try {
        const {email, senha} = req.body;

        const usuario = await usuariosModel.buscarPorEmail(email);

        if(!usuario) {
            return res.status(401).json({
                error: "E-mail ou senha incorretos"
            });
        };

        const senhaVerificada = await verificarHashSenha(senha,{
            saltArmazenado: usuario.senha_salt,
            hashSenhaArmazenada: usuario.senha_hash
        });

        if(!senhaVerificada) {
            return res.status(401).json({
                error: "E-mail ou senha incorretos"
            });
        };

        console.log("process.env.JWT_SECRET:", process.env.JWT_SECRET);
        console.log("process.env.JWT_EXPIRES_IN:", process.env.JWT_EXPIRES_IN);

        const token = jwt.sign(
            {tipo: usuario.tipo},
            process.env.JWT_SECRET,
            {
                subject: String(usuario.id),
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );

        return res.status(200).json({
            mensagem: "Login realizado com sucesso",
            token,
            usuario: {
                id: usuario.id,
                nomeCompleto: usuario.nome_completo,
                email: usuario.email,
                tipo: usuario.tipo
            }

        });

    } catch(error) {
        console.error("Erro ao realizar login:\n", error);

        return res.status(500).json({
            error: "Erro interno ao realizar login"
        });
    };

};

module.exports = {
    cadastrar,
    login
};
