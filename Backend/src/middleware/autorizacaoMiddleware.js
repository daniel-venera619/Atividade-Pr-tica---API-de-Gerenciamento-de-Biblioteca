function autorizacao(...tiposPermitidos){
    return (req, res, next) => {
        console.log("\nENTROU NO AUTORIZACAO\n")
        if(!tiposPermitidos.includes(req.usuario.tipo)){            
            return res.status(403).json({
                error: "Você não posui permissão para realizar essa operação"
            });
        };
        
        console.log("\nSAIU DO AUTORIZACAO\n")
        next();
    };
};

module.exports = autorizacao;