const jwt = require('jsonwebtoken');

const AuthenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token not provided' });
    }
    try {
        const decoded = jwt.verify(token, 'your_jwt_secret');
        console.log(decoded);
        req.auth = {
            current_id: decoded.current_id,
            role: decoded.role,
        };
        next();
    } catch (error) {
        console.error(`Error verifying token: ${error.message}`);
        return res.status(403).json({ error: 'Invalid token' });
    }
}
module.exports = { AuthenticateToken };