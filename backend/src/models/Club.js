const pool = require('../config/database');

class Club {
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM clubs ORDER BY id DESC');
    return rows;
  }
}

module.exports = Club;
