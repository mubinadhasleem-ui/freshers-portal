const pool = require('../config/database');

class Scholarship {
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM scholarships ORDER BY id DESC');
    return rows;
  }
}

module.exports = Scholarship;