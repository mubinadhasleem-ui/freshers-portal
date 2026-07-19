const pool = require('../config/database');

class Resource {
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM resources ORDER BY id DESC');
    return rows;
  }
}

module.exports = Resource;