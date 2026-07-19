const pool = require('../config/database');

class Event {
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM events ORDER BY id DESC');
    return rows;
  }

  static async create(data) {
    const { title, description, date, location } = data;
    const [result] = await pool.execute(
      'INSERT INTO events (title, description, date, location) VALUES (?, ?, ?, ?)',
      [title, description, date, location]
    );

    return { id: result.insertId, title, description, date, location };
  }

  static async destroy({ where = {} }) {
    const id = where.id;
    if (!id) {
      return 0;
    }

    const [result] = await pool.execute('DELETE FROM events WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Event;