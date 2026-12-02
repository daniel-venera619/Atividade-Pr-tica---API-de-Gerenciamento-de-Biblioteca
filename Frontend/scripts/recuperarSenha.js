const formRecuperacao = document.querySelector("#formRecuperacao");
const mensagemRecuperacao = document.querySelector("#mensagemRecuperacao");

formRecuperacao.addEventListener("submit", (evento) => {
    evento.preventDefault();
    mensagemRecuperacao.textContent =
        "Não foi possível enviar o link: o serviço de recuperação ainda não está disponível.";
});