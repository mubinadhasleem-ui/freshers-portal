const pool = require('../config/database');

class Announcement {
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM announcements ORDER BY id DESC');
    return rows;
  }
}

module.exports = Announcement;