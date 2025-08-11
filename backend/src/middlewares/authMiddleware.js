const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET;

exports.verifyAuth = (req, res, next) => {
  const authHeader = req.headers["authorization"];
 // console.log("🟡 Encabezado Authorization recibido:", authHeader);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //console.error("🔴 Token no proporcionado o mal formado");
    return res.status(401).json({ error: "Token no proporcionado o formato incorrecto" });
  }

  const token = authHeader.split(" ")[1];
  //console.log("🟢 Token extraído:", token);

  try {
    const decoded = jwt.verify(token, secret);
    //console.log("✅ Token válido. Usuario decodificado:", decoded);

    req.user = decoded;
    //console.log("Usuario decodificado del token:", decoded);
    next();
  } catch (error) {
    console.error("❌ Error al verificar token:", error.message);
    return res.status(403).json({ error: "Token inválido o expirado" });
  }
};
