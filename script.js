function generateQRCode() {
  const qrText = document.getElementById("qrText").value;
  const qrCodeDiv = document.getElementById("qrCode");

  qrCodeDiv.style.display = "flex";
qrCodeDiv.style.justifyContent = "center";


  qrCodeDiv.innerHTML = "";
  qrCodeDiv.style.display = "flex";
  qrCodeDiv.style.justifyContent = "center";


  if (!qrText.trim()) {
    alert("Please enter some text or URL.");
    return;
  }

  
  new QRCode(qrCodeDiv, {
    text: qrText,
    width: 200,
    height: 200,
    colorDark: "#000000",
    colorLight: "#ffffff",
  });
}
