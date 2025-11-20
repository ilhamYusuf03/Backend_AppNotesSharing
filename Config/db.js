const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',     // karena Node jalan di Windows
  user: 'user',
  password: 'password',
  database: 'notesdb',
  port: 5432
});

module.exports = pool;
