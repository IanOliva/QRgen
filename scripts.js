function generateQR() {
    const qrImageContainer = document.querySelector("#qr-image");
    const img = document.querySelector("#img");
    const errorSpan = document.querySelector("#qr-image .error");
    const QRtext = document.querySelector("#text").value.trim();

    if (QRtext.length === 0) {
        errorSpan.textContent = "Ingresa lo que quieras generar como qr";
        img.style.display = "none";
        qrImageContainer.classList.remove("d-none");
    } else {
        img.style.display = "block";
        errorSpan.textContent = "";
        img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(QRtext)}`;
        qrImageContainer.classList.remove("d-none");
    }
}

