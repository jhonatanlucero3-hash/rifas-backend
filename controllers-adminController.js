const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin = require("./models-Admin");
const Raffle = require("./models-Raffle");
const Participant = require("./models-Participant");

// POST /api/admin/login
async function login(req, res) {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(401).json({ error: "Usuario o clave incorrectos" });

  const ok = await bcrypt.compare(password, admin.passwordHash);
  if (!ok) return res.status(401).json({ error: "Usuario o clave incorrectos" });

  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: "12h" });
  res.json({ token });
}

// POST /api/admin/raffles  (multipart/form-data, campo "image" opcional)
async function createRaffle(req, res) {
  const { title, description, pricePerNumber, totalNumbers, drawDate } = req.body;

  if (!title || !pricePerNumber || !totalNumbers || !drawDate) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  const raffle = await Raffle.create({
    title,
    description: description || "",
    imageUrl: req.file ? req.file.path : "",
    pricePerNumber: Number(pricePerNumber),
    totalNumbers: Number(totalNumbers),
    drawDate: new Date(drawDate),
  });

  res.status(201).json(raffle);
}

// PUT /api/admin/raffles/:id
async function updateRaffle(req, res) {
  const updates = { ...req.body };
  if (req.file) updates.imageUrl = req.file.path;

  const raffle = await Raffle.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!raffle) return res.status(404).json({ error: "Rifa no encontrada" });

  res.json(raffle);
}

// GET /api/admin/raffles/:id/participants
async function listParticipants(req, res) {
  const participants = await Participant.find({ raffle: req.params.id }).sort({
    createdAt: -1,
  });
  res.json(participants);
}

// POST /api/admin/participants/:id/approve
async function approvePayment(req, res) {
  const participant = await Participant.findById(req.params.id);
  if (!participant) return res.status(404).json({ error: "No encontrado" });

  participant.paymentStatus = "aprobado";
  await participant.save();

  // Pasa los numeros de "reservados" a "vendidos" en la rifa
  const raffle = await Raffle.findById(participant.raffle);
  raffle.reservedNumbers = raffle.reservedNumbers.filter(
    (n) => !participant.numbers.includes(n)
  );
  const alreadySold = new Set(raffle.soldNumbers);
  participant.numbers.forEach((n) => alreadySold.add(n));
  raffle.soldNumbers = [...alreadySold];
  await raffle.save();

  res.json({ message: "Pago aprobado, numeros confirmados", participant });
}

// POST /api/admin/participants/:id/reject
async function rejectPayment(req, res) {
  const participant = await Participant.findById(req.params.id);
  if (!participant) return res.status(404).json({ error: "No encontrado" });

  participant.paymentStatus = "rechazado";
  await participant.save();

  // Libera los numeros para que otro los pueda elegir
  const raffle = await Raffle.findById(participant.raffle);
  raffle.reservedNumbers = raffle.reservedNumbers.filter(
    (n) => !participant.numbers.includes(n)
  );
  await raffle.save();

  res.json({ message: "Pago rechazado, numeros liberados", participant });
}

// POST /api/admin/raffles/:id/draw-winner
async function drawWinner(req, res) {
  const raffle = await Raffle.findById(req.params.id);
  if (!raffle) return res.status(404).json({ error: "Rifa no encontrada" });

  const confirmedParticipants = await Participant.find({
    raffle: raffle._id,
    paymentStatus: "aprobado",
  });

  if (confirmedParticipants.length === 0) {
    return res.status(400).json({ error: "No hay participantes confirmados todavia" });
  }

  // Arma la bolsa de numeros confirmados y elige uno al azar
  const pool = [];
  confirmedParticipants.forEach((p) => {
    p.numbers.forEach((n) => pool.push({ number: n, participant: p }));
  });
  const winnerEntry = pool[Math.floor(Math.random() * pool.length)];

  raffle.status = "finalizada";
  raffle.winner = {
    participant: winnerEntry.participant._id,
    number: winnerEntry.number,
    drawnAt: new Date(),
  };
  await raffle.save();

  res.json({
    message: "Ganador seleccionado",
    winnerNumber: winnerEntry.number,
    winnerName: `${winnerEntry.participant.firstName} ${winnerEntry.participant.lastName}`,
    winnerPhone: winnerEntry.participant.phone,
  });
}

module.exports = {
  login,
  createRaffle,
  updateRaffle,
  listParticipants,
  approvePayment,
  rejectPayment,
  drawWinner,
};
