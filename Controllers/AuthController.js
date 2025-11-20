const pool = require('../Config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { username, password } = req.body;

    try {
        const hashed = await bcrypt.hash(password, 10);

        await pool.query(
            "INSERT INTO users (username, password) VALUES ($1, $2)",
            [username, hashed]
        );

        res.json({ message: "User registered" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const data = await pool.query(
            "SELECT * FROM users WHERE username=$1",
            [username]
        );

        if (data.rows.length === 0)
            return res.status(400).json({ message: "User not found" });

        const user = data.rows[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch)
            return res.status(400).json({ message: "Wrong password" });

        const token = jwt.sign(
            { id: user.id, username: user.username },
            "SECRETKEY123",
            { expiresIn: "1d" }
        );

        res.json({ token });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
