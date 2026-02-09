const mysql = require('mysql2/promise');

let pool;

const initDatabase = async () => {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'sarkari_portal',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    const connection = await pool.getConnection();
    console.log('✅ MySQL Connected Successfully');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS jobs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(500) NOT NULL,
        organization VARCHAR(255) NOT NULL,
        post_name VARCHAR(255),
        total_vacancies INT,
        category ENUM('state', 'central') NOT NULL,
        state VARCHAR(100),
        department VARCHAR(255),
        eligibility TEXT,
        age_limit VARCHAR(100),
        application_start_date DATE,
        application_end_date DATE,
        exam_date DATE,
        application_fee VARCHAR(255),
        selection_process TEXT,
        official_notification_url TEXT,
        apply_url TEXT NOT NULL,
        result_url TEXT,
        admit_card_url TEXT,
        status ENUM('upcoming', 'ongoing', 'past', 'result_declared') DEFAULT 'upcoming',
        is_featured BOOLEAN DEFAULT FALSE,
        views INT DEFAULT 0,
        clicks INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS email_subscribers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const [adminExists] = await connection.query('SELECT * FROM admins WHERE email = ?', ['admin@sarkariportal.com']);
    if (adminExists.length === 0) {
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await connection.query(
        'INSERT INTO admins (email, password, name) VALUES (?, ?, ?)',
        ['admin@sarkariportal.com', hashedPassword, 'Admin User']
      );
      console.log('✅ Default admin created: admin@sarkariportal.com / admin123');
    }

    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
};

const getPool = () => {
  if (!pool) {
    throw new Error('Database pool not initialized');
  }
  return pool;
};

module.exports = { initDatabase, getPool };