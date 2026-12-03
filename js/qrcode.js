
const campoEndereco = document.getElementById("endereco");
const areaCodigo = document.getElementById("codigo");
const mensagem = document.getElementById("mensagem-qrcode");

let qrGerado = false;

// Gera o QR Code do catálogo público.
document.getElementById("gerar").addEventListener("click", () => {
    const endereco = campoEndereco.value.trim();

    if (!endereco) {
        mensagem.textContent = "Digite o endereço do catálogo.";
        return;
    }

    let url;

    try {
        url = new URL(endereco);
    } catch {
        mensagem.textContent = "Digite um endereço válido.";
        return;
    }

    if (url.protocol !== "https:") {
        mensagem.textContent = "Use o endereço público iniciado com https://";
        return;
    }

    if (url.pathname.includes("login") ||
        url.pathname.includes("admin")) {
        mensagem.textContent =
            "Use o endereço principal do catálogo, não o login ou administrador.";
        return;
    }

    if (typeof QRCode === "undefined") {
        mensagem.textContent =
            "Não foi possível carregar o gerador. Confira sua conexão com a internet.";
        return;
    }

    areaCodigo.innerHTML = "";

    new QRCode(areaCodigo, {
        text: url.href,
        width: 240,
        height: 240,
        colorDark: "#38264f",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    mensagem.textContent = "QR Code gerado com sucesso!";
    qrGerado = true;
});

// Baixa o QR Code como imagem PNG.
document.getElementById("baixar").addEventListener("click", () => {
    if (!qrGerado) {
        mensagem.textContent = "Gere o QR Code antes de baixar.";
        return;
    }

    const canvas = areaCodigo.querySelector("canvas");
    const imagem = areaCodigo.querySelector("img");

    let linkImagem;

    if (canvas) {
        linkImagem = canvas.toDataURL("image/png");
    } else if (imagem) {
        linkImagem = imagem.src;
    } else {
        mensagem.textContent = "Não foi possível encontrar a imagem.";
        return;
    }

    const link = document.createElement("a");
    link.href = linkImagem;
    link.download = "qrcode-biblioteca.png";
    link.click();

    mensagem.textContent = "Download iniciado!";
});
