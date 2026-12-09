const express = require("express");
const router = express.Router();

const livrosController = require("../controllers/livrosController");
const autenticacao= require("../middleware/autenticacaoMiddleware");
const autorizacao = require("../middleware/autorizacaoMiddleware");

router.get("/", autenticacao, livrosController.buscarLivros);
router.get("/:id", autenticacao, livrosController.buscarLivroPorId);


router.post("/", autenticacao, autorizacao("admin"), livrosController.criarLivro);
router.put("/:id", autenticacao, autorizacao("admin"), livrosController.editarLivro);
router.delete("/:id", autenticacao, autorizacao("admin"), livrosController.excluirLivro);

module.exports = router;
