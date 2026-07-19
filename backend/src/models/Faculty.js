const pool = require('../config/database');

class Faculty {
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM faculty ORDER BY id DESC');
    return rows;
  }
}

module.exports = Faculty;