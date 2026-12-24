const Raffle = require("./models-Raffle");

// GET /api/raffles  -> lista publica de rifas activas
async function listRaffles(req, res) {
  const raffles = await Raffle.find({ status: { $ne: "finalizada" } }).sort({
    createdAt: -1,
  });

  const result = raffles.map((r) => ({
    id: r._id,
    title: r.title,
    description: r.description,
    imageUrl: r.imageUrl,
    pricePerNumber: r.pricePerNumber,
    totalNumbers: r.totalNumbers,
    numbersAvailable: r.totalNumbers - r.soldNumbers.length - r.reservedNumbers.length,
    drawDate: r.drawDate,
    status: r.status,
  }));

  res.json(result);
}

// GET /api/raffles/:id -> detalle de una rifa, con los numeros ya ocupados
async function getRaffle(req, res) {
  const raffle = await Raffle.findById(req.params.id);
  if (!raffle) return res.status(404).json({ error: "Rifa no encontrada" });

  const takenNumbers = [...raffle.soldNumbers, ...raffle.reservedNumbers];

  res.json({
    id: raffle._id,
    title: raffle.title,
    description: raffle.description,
    imageUrl: raffle.imageUrl,
    pricePerNumber: raffle.pricePerNumber,
    totalNumbers: raffle.totalNumbers,
    takenNumbers,
    drawDate: raffle.drawDate,
    status: raffle.status,
  });
}

module.exports = { listRaffles, getRaffle };
