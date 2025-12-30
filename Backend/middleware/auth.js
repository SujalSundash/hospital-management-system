const jwt = require("jsonwebtoken");

const auth = (roles = []) => {
  // roles can be a single role string or an array of allowed roles
  if (typeof roles === "string") {
    roles = [roles];
  }
  return (req, res, next) => {
    try {
      const token = req.headers.authorization?.split(" ")[1]; // "Bearer token"

      if (!token) {
        return res.status(401).json({ success: false, message: "No token provided" });
      }

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // contains id and role

      // Check if user role is allowed
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ success: false, message: "Access forbidden" });
      }

      next();
    } catch (err) {
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
  };
};

module.exports = auth;
