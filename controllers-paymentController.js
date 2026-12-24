const Participant = require("./models-Participant");

// POST /api/participants/:id/payment-proof  (multipart/form-data, campo "proof")
// La imagen ya llega subida a Cloudinary gracias al middleware de multer.
async function uploadPaymentProof(req, res) {
  const participant = await Participant.findById(req.params.id);
  if (!participant) return res.status(404).json({ error: "No encontrado" });

  if (!req.file) {
    return res.status(400).json({ error: "No se recibio ninguna imagen" });
  }

  participant.paymentProofUrl = req.file.path; // URL publica de Cloudinary
  participant.paymentStatus = "en_revision";
  await participant.save();

  res.json({
    message: "Comprobante recibido. Un administrador lo revisara pronto.",
    paymentProofUrl: participant.paymentProofUrl,
    status: participant.paymentStatus,
  });
}

module.exports = { uploadPaymentProof };
