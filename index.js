const QRCode = require("qrcode");
const fs = require("fs");

async function generateQR() {
  const url = "https://treehouseqr.vercel.app/";   // QR yönlendirme linki
  const filePath = "treehouseqr.vercel.app.png";                       // Çıkış dosyası

  await QRCode.toFile(filePath, url, {
    color: {
      dark: "#000000", // QR rengi
      light: "#FFFFFF", // Arka plan
    },
    width: 1200,          // yüksek çözünürlük
    margin: 4,            // QR kenar boşluğu
    errorCorrectionLevel: "H", // yüksek hata toleransı
  });

  console.log("Hazır! →", filePath);
}

generateQR();
