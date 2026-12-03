
const formularioSenha = document.getElementById("form-nova-senha");
const campoNovaSenha = document.getElementById("nova-senha");
const campoConfirmarSenha = document.getElementById("confirmar-senha");
const mensagemSenha = document.getElementById("mensagem-senha");

let sessaoRecuperacaoValida = false;

// Aguarda a confirmação de que o link de recuperação foi aberto.
db.auth.onAuthStateChange((evento) => {
    if (evento === "PASSWORD_RECOVERY") {
        sessaoRecuperacaoValida = true;
        mensagemSenha.textContent = "Link confirmado. Você já pode cadastrar sua nova senha.";
    }
});

formularioSenha.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const senha = campoNovaSenha.value;
    const confirmacao = campoConfirmarSenha.value;

    if (senha.length < 8) {
        mensagemSenha.textContent = "A senha precisa ter pelo menos 8 caracteres.";
        return;
    }

    if (senha !== confirmacao) {
        mensagemSenha.textContent = "As senhas não são iguais.";
        return;
    }

    if (!sessaoRecuperacaoValida) {
        mensagemSenha.textContent =
            "Abra primeiro o link de recuperação recebido no seu e-mail.";
        return;
    }

    mensagemSenha.textContent = "Salvando nova senha...";

    const { error } = await db.auth.updateUser({
        password: senha
    });

    if (error) {
        mensagemSenha.textContent = "Erro ao atualizar a senha: " + error.message;
        return;
    }

    mensagemSenha.textContent =
        "Senha alterada com sucesso! Você será direcionado ao login.";

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2500);
});
