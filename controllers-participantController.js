const Raffle = require("./models-Raffle");
const Participant = require("./models-Participant");
const generateOrderCode = require("./utils-generateOrderCode");

// POST /api/participants
// Body: { raffleId, firstName, lastName, dni, phone, email, numbers: [1,2,3], consentAccepted }
async function registerParticipant(req, res) {
  const { raffleId, firstName, lastName, dni, phone, email, numbers, consentAccepted } =
    req.body;

  if (!raffleId || !firstName || !lastName || !dni || !phone || !Array.isArray(numbers) || numbers.length === 0) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  if (!consentAccepted) {
    return res.status(400).json({ error: "Debes aceptar el consentimiento de datos" });
  }

  const raffle = await Raffle.findById(raffleId);
  if (!raffle) return res.status(404).json({ error: "Rifa no encontrada" });
  if (raffle.status !== "activa") {
    return res.status(400).json({ error: "Esta rifa ya no esta activa" });
  }

  // Revisa que ningun numero elegido este fuera de rango o ya ocupado
  const taken = new Set([...raffle.soldNumbers, ...raffle.reservedNumbers]);
  const invalid = numbers.find(
    (n) => n < 1 || n > raffle.totalNumbers || taken.has(n)
  );
  if (invalid !== undefined) {
    return res.status(409).json({ error: `El numero ${invalid} ya no esta disponible` });
  }

  const totalAmount = numbers.length * raffle.pricePerNumber;
  const orderCode = generateOrderCode();

  const participant = await Participant.create({
    raffle: raffle._id,
    orderCode,
    firstName,
    lastName,
    dni,
    phone,
    email: email || "",
    numbers,
    totalAmount,
    consentAccepted: true,
  });

  // Reserva los numeros mientras se revisa el pago (evita que otro los tome)
  raffle.reservedNumbers.push(...numbers);
  await raffle.save();

  res.status(201).json({
    participantId: participant._id,
    orderCode: participant.orderCode,
    totalAmount: participant.totalAmount,
    numbers: participant.numbers,
    nextStep: "Sube la captura de tu pago (Yape/Plin) en /api/participants/:id/payment-proof",
  });
}

// GET /api/participants/:id/status
async function getParticipantStatus(req, res) {
  const participant = await Participant.findById(req.params.id);
  if (!participant) return res.status(404).json({ error: "No encontrado" });

  const statusLabel = {
    pendiente_comprobante: "DISPONIBLE - falta subir tu comprobante de pago",
    en_revision: "PAGO PENDIENTE - estamos revisando tu comprobante",
    aprobado: "CONFIRMADO - tu numero quedo registrado",
    rechazado: "RECHAZADO - el comprobante no pudo validarse, contactanos",
  };

  res.json({
    orderCode: participant.orderCode,
    numbers: participant.numbers,
    paymentStatus: participant.paymentStatus,
    label: statusLabel[participant.paymentStatus],
  });
}

module.exports = { registerParticipant, getParticipantStatus };
