// Script para crear (o resetear) el usuario administrador en la base de datos.
// Se ejecuta UNA vez (o cuando quieras cambiar la clave) con: npm run seed:admin
require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./config-db");
const Admin = require("./models-Admin");

async function run() {
  await connectDB();

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    console.error("Falta ADMIN_USERNAME o ADMIN_PASSWORD en el .env");
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await Admin.findOneAndUpdate(
    { username },
    { username, passwordHash },
    { upsert: true, new: true }
  );

  console.log(`Admin "${username}" creado/actualizado correctamente.`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
