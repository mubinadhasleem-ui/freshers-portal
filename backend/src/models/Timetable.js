const pool = require('../config/database');

class Timetable {
  static async findByBatch(batch) {
    const [rows] = await pool.execute('SELECT * FROM timetable WHERE batch = ? ORDER BY id DESC', [batch]);
    return rows;
  }
}

module.exports = Timetable;