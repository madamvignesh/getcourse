const initializeDatabase = require('../database/baseconnect');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { v4: uuid } = require('uuid');

const Login = async (req, res) => {
    const { username, password } = req.body;
    const db = await initializeDatabase();
    try {
        const user = await db.get('SELECT * FROM user WHERE username = ?', [username]);
        if (!user) {
            return res.status(400).json({ error: 'Invalid username' });
        }
        console.log(user.id);
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid password' });
        }
        const token = jwt.sign({ current_id: user.id, role: user.role, username: user.username }, 'your_jwt_secret', { expiresIn: '1h' });
        res.status(200).json({
            token,
            role: user.role,
            username: user.username,
        });

    } catch (error) {
        console.error(`Error during login: ${error.message}`);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const SignUp = async (req, res) => {
    const { username, password, role } = req.body;
    const db = await initializeDatabase();
    const userId = uuid();
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await db.run('INSERT INTO user (id, username, password, role) VALUES (?, ?, ?, ?)', [userId, username, hashedPassword, role]);
        res.status(201).json({ id: userId, username, role });
    } catch (error) {
        console.error(`Error during signup: ${error.message}`);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = { Login, SignUp };