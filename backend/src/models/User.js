const pool = require('../config/database');

class User {
  static async create({ name, email, password, role = 'student' }) {
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role]
    );

    return { id: result.insertId, name, email, role, password };
  }

  static async findOne({ where = {} }) {
    const [key] = Object.keys(where);
    const value = where[key];

    if (!key) {
      return null;
    }

    const [rows] = await pool.execute(
      `SELECT id, name, email, password, role FROM users WHERE ${key} = ? LIMIT 1`,
      [value]
    );

    return rows[0] || null;
  }

  static async findByPk(id, options = {}) {
    const attributes = Array.isArray(options.attributes)
      ? options.attributes.join(', ')
      : 'id, name, email, role';

    const [rows] = await pool.execute(
      `SELECT ${attributes} FROM users WHERE id = ? LIMIT 1`,
      [id]
    );

    return rows[0] || null;
  }

  static async count({ where = {} }) {
    const [key] = Object.keys(where);
    const value = where[key];

    if (!key) {
      const [rows] = await pool.execute('SELECT COUNT(*) AS count FROM users');
      return rows[0].count;
    }

    const [rows] = await pool.execute(`SELECT COUNT(*) AS count FROM users WHERE ${key} = ?`, [value]);
    return rows[0].count;
  }
}

module.exports = User;