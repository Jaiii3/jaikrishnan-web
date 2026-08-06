const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  ssl: process.env.DATABASE_URL?.includes('sslmode=require') ? true : false,
});

pool.on('error', (err) => {
  console.error('Unexpected PG pool error:', err.message);
});

async function saveMessage({ name, email, message, ipAddress }) {
  const result = await pool.query(
    `INSERT INTO contact_messages (name, email, message, ip_address)
     VALUES ($1, $2, $3, $4)
     RETURNING id, created_at`,
    [name, email, message, ipAddress]
  );
  return result.rows[0];
}

async function markEmailSent(id) {
  await pool.query('UPDATE contact_messages SET email_sent = TRUE WHERE id = $1', [id]);
}

async function listMessages({ limit = 50, offset = 0 }) {
  const result = await pool.query(
    `SELECT id, name, email, message, email_sent, created_at
     FROM contact_messages
     ORDER BY created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  return result.rows;
}

module.exports = { pool, saveMessage, markEmailSent, listMessages };
