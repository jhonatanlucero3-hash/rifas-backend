const mongoose = require("mongoose");

const participantSchema = new mongoose.Schema(
  {
    raffle: { type: mongoose.Schema.Types.ObjectId, ref: "Raffle", required: true },
    orderCode: { type: String, required: true, unique: true }, // codigo que ve el participante, ej. "RF-0F3K9A"
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dni: { type: String, required: true },
    phone: { type: String, required: true }, // WhatsApp
    email: { type: String, default: "" },
    numbers: { type: [Number], required: true },
    totalAmount: { type: Number, required: true },
    consentAccepted: { type: Boolean, required: true },
    paymentProofUrl: { type: String, default: "" }, // captura del Yape/Plin, en Cloudinary
    paymentStatus: {
      type: String,
      enum: ["pendiente_comprobante", "en_revision", "aprobado", "rechazado"],
      default: "pendiente_comprobante",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Participant", participantSchema);
