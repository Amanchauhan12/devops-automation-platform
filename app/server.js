const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('DevOps Automation Platform'));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const { Pool } = require('pg');
const pool = new Pool(); // settings environment variables se aati hain

app.get('/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ db: 'ok', time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ db: 'error' });
  }
});

app.listen(3000, () => console.log('Running on port 3000'));