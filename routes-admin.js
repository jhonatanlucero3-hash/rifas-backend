const express = require("express");
const router = express.Router();
const requireAdmin = require("./middleware-auth");
const { uploadRaffleImage } = require("./middleware-upload");
const {
  login,
  createRaffle,
  updateRaffle,
  listParticipants,
  approvePayment,
  rejectPayment,
  drawWinner,
} = require("./controllers-adminController");

// Login es publico (es como entras al panel)
router.post("/login", login);

// Todo lo de abajo exige estar logueado como admin
router.use(requireAdmin);

router.post("/raffles", uploadRaffleImage.single("image"), createRaffle);
router.put("/raffles/:id", uploadRaffleImage.single("image"), updateRaffle);
router.get("/raffles/:id/participants", listParticipants);
router.post("/participants/:id/approve", approvePayment);
router.post("/participants/:id/reject", rejectPayment);
router.post("/raffles/:id/draw-winner", drawWinner);

module.exports = router;
