const jwt = require("jsonwebtoken");

// Protege las rutas de admin: exige un token valido en el header
// "Authorization: Bearer <token>" (ese token lo entrega /api/admin/login)
function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Falta el token de administrador" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token invalido o vencido" });
  }
}

module.exports = requireAdmin;
