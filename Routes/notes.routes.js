const express = require('express');
const router = express.Router();
const NotesController = require('../Controllers/NotesController');
const AuthMiddleware = require('../Middleware/AuthMiddleware');
const upload = require('../Middleware/UploadMiddleware');

router.post('/', AuthMiddleware, upload.single('image'), NotesController.createNote);
router.get('/', AuthMiddleware, NotesController.getNotes);
router.delete('/:id', AuthMiddleware, NotesController.deleteNote);

module.exports = router;
