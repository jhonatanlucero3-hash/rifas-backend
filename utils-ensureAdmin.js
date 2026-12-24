// Crea el usuario administrador automaticamente al arrancar el servidor,
// SOLO si todavia no existe ninguno. Asi no hace falta correr un script
// aparte a mano (util para Render, donde no hay terminal en el plan gratis).
const bcrypt = require("bcryptjs");
const Admin = require("./models-Admin");

async function ensureAdminExists() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    console.warn(
      "[Admin] Falta ADMIN_USERNAME o ADMIN_PASSWORD, no se creo ningun admin."
    );
    return;
  }

  const existing = await Admin.findOne({ username });
  if (existing) {
    console.log(`[Admin] El usuario "${username}" ya existe.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await Admin.create({ username, passwordHash });
  console.log(`[Admin] Usuario "${username}" creado automaticamente.`);
}

module.exports = ensureAdminExists;
