const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    try {
        let token;

        // Перевірка наявності токена в заголовках
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ success: false, message: 'Доступ заборонено. Токен відсутній' });
        }

        // Верифікація токена
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Пошук користувача та додавання його до об'єкта запиту
        req.user = await User.findById(decoded.id);
        
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Користувача не знайдено' });
        }

        next(); 
    } catch (err) {
        res.status(401).json({ success: false, message: 'Недійсний токен' });
    }
};

module.exports = protect;