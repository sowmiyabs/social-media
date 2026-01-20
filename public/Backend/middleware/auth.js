const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "Access denied. No token provided." });

  try {
    // Remove 'Bearer ' if your frontend sends it
    const actualToken = token.startsWith("Bearer ") ? token.slice(7, token.length) : token;
    const verified = jwt.verify(actualToken, process.env.JWT_SECRET);
    req.user = verified; // Attach user data to request
    next();
  } catch (err) {
    res.status(400).json({ message: "Invalid token" });
  }
}


module.exports = verifyToken;

