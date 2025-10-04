import jwt from "jsonwebtoken";

export function authenticate(secret) {
  return (req, res, next) => {
    const token = req.cookies?.token || req.headers["authorization"]?.split(" ")[1];
    if (!token) return res.status(401).json({error: "No autenticado"});

    try {
      req.user = jwt.verify(token, secret);
      next();
    } catch {
      return res.status(403).json({error: "Token inválido o expirado"});
    }
  };
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.tipo)) {
      return res.status(403).json({error: "No autorizado"});
    }
    next();
  };
}
