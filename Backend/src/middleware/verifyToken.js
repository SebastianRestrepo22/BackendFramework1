import jwt from 'jsonwebtoken';

// Middleware para verificar token
export const verifyToken = (req, res, next) => {
    try {
        const token = req.headers['authorization']?.split(' ')[1];
        if(!token) return res.status(403).json({ message: 'No hay token.' });

        const decoded = jwt.verify(token, process.env.JWT_KEY);
        req.userId = decoded.userId;
        req.name = decoded.name;
        req.email = decoded.email;
        next();
    } catch (error) {
        console.error('Error al verificar el token: ', error);
        res.status(401).json({ message: 'Token inválido o expirado.' });
    }
}