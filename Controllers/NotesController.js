const pool = require('../Config/db');

exports.getNotes = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM notes WHERE user_id = $1",
            [req.user.id]
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createNote = async (req, res) => {
    const { title, content } = req.body;

    try {
        let imageUrl = null;

        // Jika ada file yang diupload multer
        if (req.file) {
            imageUrl = `uploads/${req.file.filename}`;
        }

        await pool.query(
            "INSERT INTO notes (user_id, title, content, image_url) VALUES ($1, $2, $3, $4)",
            [req.user.id, title, content, imageUrl]
        );

        res.json({
            message: "Note created",
            image: imageUrl
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateNote = async (req, res) => {
    const { title, content } = req.body;
    const { id } = req.params;

    try {
        let imageUrl = null;

        // Kalau user upload gambar baru
        if (req.file) {
            imageUrl = `uploads/${req.file.filename}`;
            await pool.query(
                "UPDATE notes SET image_url=$1 WHERE id=$2 AND user_id=$3",
                [imageUrl, id, req.user.id]
            );
        }

        await pool.query(
            "UPDATE notes SET title=$1, content=$2 WHERE id=$3 AND user_id=$4",
            [title, content, id, req.user.id]
        );

        res.json({
            message: "Note updated",
            image: imageUrl
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteNote = async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query(
            "DELETE FROM notes WHERE id=$1 AND user_id=$2",
            [id, req.user.id]
        );

        res.json({ message: "Note deleted" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
