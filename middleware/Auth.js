const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    let token;

    // ✅ handle both formats (IMPORTANT)
    if (authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
    } else {
        token = authHeader;
    }

    try {
        const decoded = jwt.verify(token, "secretkey");
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
};