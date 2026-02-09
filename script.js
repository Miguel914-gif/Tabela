function abrirFormulario() {
    const iframe = document.getElementsByName("conteudo")[0];
    iframe.src = "formulario.html";  // Abre o formulário no iframe
}

function abrirQRCode() {
    const iframe = document.getElementsByName("conteudo")[0];
    iframe.src = "qrcode.html";      // Abre a página do QR code no iframe
}
