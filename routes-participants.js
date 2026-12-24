const express = require("express");
const router = express.Router();
const {
  registerParticipant,
  getParticipantStatus,
} = require("./controllers-participantController");
const { uploadPaymentProof } = require("./controllers-paymentController");
const { uploadPaymentProof: uploadMiddleware } = require("./middleware-upload");

router.post("/", registerParticipant);
router.get("/:id/status", getParticipantStatus);
router.post("/:id/payment-proof", uploadMiddleware.single("proof"), uploadPaymentProof);

module.exports = router;
