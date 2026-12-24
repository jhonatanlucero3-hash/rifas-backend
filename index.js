require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config-db");

const raffleRoutes = require("./routes-raffles");
const participantRoutes = require("./routes-participants");
const adminRoutes = require("./routes-admin");
const ensureAdminExists = require("./utils-ensureAdmin");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
  })
);

// Pagina de prueba simple en la raiz, para confirmar que el servidor esta vivo.
app.get("/", (req, res) => {
  res.send(
    "<h1>Backend de Rifas - Jhoaldri</h1><p>El servidor esta corriendo. Prueba <a href=\"/api/health\">/api/health</a>.</p>"
  );
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "El backend de rifas esta funcionando" });
});

app.use("/api/raffles", raffleRoutes);
app.use("/api/participants", participantRoutes);
app.use("/api/admin", adminRoutes);

// Manejo simple de errores (por ejemplo, si Cloudinary o Mongo fallan)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

const PORT = process.env.PORT || 4000;

connectDB()
  .then(async () => {
    await ensureAdminExists();
    app.listen(PORT, () => {
      console.log(`[Servidor] escuchando en el puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("No se pudo conectar a MongoDB:", err.message);
    process.exit(1);
  });
