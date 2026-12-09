import QRCode from "https://esm.sh/qrcode@1.5.4";

const form = document.querySelector("#qr-form");
const canvas = document.querySelector("#qr-canvas");
const result = document.querySelector("#result");
const statusText = document.querySelector("#status");
const generateButton = document.querySelector("#generate");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = document.querySelector("#content").value.trim();
  if (!text) return;
  generateButton.disabled = true;
  statusText.classList.remove("error");
  statusText.textContent = "Gerando seu QR code…";
  try {
    await QRCode.toCanvas(canvas, text, {
      width: Number(document.querySelector("#size").value),
      margin: 2,
      errorCorrectionLevel: "H",
      color: { dark: "#0d1117", light: "#ffffff" },
    });
    result.hidden = false;
    statusText.textContent = "Pronto. Escaneie ou baixe a imagem.";
  } catch (error) {
    result.hidden = true;
    statusText.textContent = "Não foi possível gerar o QR code. Reduza o conteúdo e tente de novo.";
    statusText.classList.add("error");
    console.error(error);
  } finally {
    generateButton.disabled = false;
  }
});

document.querySelector("#download").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "qrcode.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
