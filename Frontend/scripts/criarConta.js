const API_URL = "http://localhost:3042";

const formCadastro = document.querySelector("#formCadastro");
const campoSenha = document.querySelector("#senha");
const campoConfirmarSenha = document.querySelector("#confirmarSenha");
const botaoCadastro = document.querySelector("#botaoCadastro");
const mensagemCadastro = document.querySelector("#mensagemCadastro");

formCadastro.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (campoSenha.value !== campoConfirmarSenha.value) {
        mensagemCadastro.textContent = "As senhas não coincidem.";
        campoConfirmarSenha.focus();
        return;
    }

    const dadosCadastro = {
        nomeCompleto: document.querySelector("#nomeCompleto").value.trim(),
        cpf: document.querySelector("#cpf").value.trim(),
        dataAniversario: document.querySelector("#dataAniversario").value,
        email: document.querySelector("#email").value.trim(),
        telefone: document.querySelector("#telefone").value.trim(),
        senha: campoSenha.value
    };

    botaoCadastro.disabled = true;
    mensagemCadastro.textContent = "Criando sua conta...";

    try {
        const resposta = await fetch(`${API_URL}/usuarios`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosCadastro)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.error || dados.mensagem || "Não foi possível criar a conta.");
        }

        mensagemCadastro.textContent = "Conta criada com sucesso! Você já pode entrar.";
        formCadastro.reset();
    } catch (error) {
        mensagemCadastro.textContent = error.message || "Não foi possível conectar à API.";
    } finally {
        botaoCadastro.disabled = false;
    }
});