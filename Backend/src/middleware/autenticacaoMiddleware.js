const jwt = require ('jsonwebtoken');
const usuarioModel = require ('../models/usuariosModel');

async function autenticacao(req, res, next) {
    console.log("\nENTROU NO AUTENTICACAO\n")
    try{
        const authorization = req.headers.authorization;
        if(!authorization){
            return res.status(401).json({
                mensagem: "Acesso não autorizado: token não fornecido"
            });
        };

        const [tipo, token] = authorization.split(" ");
        const dadosToken = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        const usuario = await usuarioModel.buscarPorId(Number(dadosToken.sub));

        if (!usuario) {
            return res.status(404).json({
                erro: "usuário não encontrado"
            });
        };

        req.usuario = {
            id: usuario.id,
            tipo: usuario.tipo
        };

        console.log("\nSAIU DO AUTENTICACAO\n")
        next();
    }catch (error) {
        console.error("Erro interno na autenticação:\n", error);

        if(error.name === "TokenExpiredError"){
            return res.status(401).json({
                error: "Token invalido ou expirado"
            });
        }

        return res.status(500).json({
             mensagem: "Erro interno na autenticação" 
        });
    }
};

module.exports = autenticacao;