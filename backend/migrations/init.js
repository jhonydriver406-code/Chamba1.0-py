const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

const initDB = async () => {
  try {
    console.log('📦 Creando tablas...');

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        phone VARCHAR(20) UNIQUE NOT NULL,
        pin_hash VARCHAR(255) NOT NULL,
        occupation VARCHAR(100),
        zone VARCHAR(100),
        description TEXT,
        rating NUMERIC(3,1) DEFAULT 0,
        credits INT DEFAULT 0,
        highlighted BOOLEAN DEFAULT false,
        banned BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id SERIAL PRIMARY KEY,
        worker_id INT REFERENCES users(id) ON DELETE CASCADE,
        reviewer_id INT REFERENCES users(id) ON DELETE CASCADE,
        rating INT CHECK (rating >= 1 AND rating <= 10),
        comment TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS works (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
      CREATE INDEX IF NOT EXISTS idx_users_occupation ON users(occupation);
      CREATE INDEX IF NOT EXISTS idx_reviews_worker ON reviews(worker_id);
      CREATE INDEX IF NOT EXISTS idx_works_user ON works(user_id);
    `);

    console.log('✅ Base de datos lista');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
};

initDB();
