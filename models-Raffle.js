const mongoose = require("mongoose");

const raffleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    imageUrl: { type: String, default: "" }, // foto del premio, guardada en Cloudinary
    pricePerNumber: { type: Number, required: true }, // precio de cada numero, en soles
    totalNumbers: { type: Number, required: true }, // cuantos numeros tiene la rifa (ej. 100)
    soldNumbers: { type: [Number], default: [] }, // numeros ya confirmados (pago aprobado)
    reservedNumbers: { type: [Number], default: [] }, // numeros con pago pendiente de revision
    drawDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["activa", "cerrada", "finalizada"],
      default: "activa",
    },
    winner: {
      participant: { type: mongoose.Schema.Types.ObjectId, ref: "Participant" },
      number: Number,
      drawnAt: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Raffle", raffleSchema);
