const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./config-cloudinary");

// Fotos de productos/premios de las rifas
const raffleImageStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "rifas/premios",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});

// Capturas de pantalla del pago (Yape/Plin)
const paymentProofStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "rifas/comprobantes",
    allowed_formats: ["jpg", "jpeg", "png", "webp", "pdf"],
  },
});

const uploadRaffleImage = multer({ storage: raffleImageStorage });
const uploadPaymentProof = multer({ storage: paymentProofStorage });

module.exports = { uploadRaffleImage, uploadPaymentProof };
