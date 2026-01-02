const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    let token;

    console.log("AUTH HEADER:", req.headers.authorization);

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];

            console.log("TOKEN RECEIVED:", token);
            console.log("JWT_SECRET USED:", process.env.JWT_SECRET);

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            console.log("DECODED TOKEN:", decoded);

            req.user = await User.findById(decoded.id).select("-password");

            return next();
        } catch (error) {
            console.error("JWT VERIFY ERROR:", error.message);
            return res.status(401).json({ message: "Not authorized, token failed" });
        }
    }

    return res.status(401).json({ message: "Not authorized, no token" });
};

module.exports = { protect };
