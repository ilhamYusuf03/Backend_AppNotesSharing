const express = require('express');
const app = express();
require('dotenv').config();

app.use(express.json()); // wajib!

// ==== Tambahkan ini ====
const logger = require('./Middleware/LoggerMiddleware'); 
app.use(logger);
// ========================

const notesRoutes = require('./Routes/notes.routes');
const authRoutes = require('./Routes/auth.routes');

app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);
app.use('/uploads', express.static('uploads'));


app.listen(3000, () => console.log('Server running on port 3000'));
