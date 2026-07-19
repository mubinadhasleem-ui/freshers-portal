const pool = require('../config/database');

class Complaint {
  static async create({ subject, description, studentName, studentEmail, status = 'pending', adminRemarks = null }) {
    const [result] = await pool.execute(
      `INSERT INTO complaints (subject, description, student_name, student_email, status, admin_remarks, created_at)
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [subject, description, studentName, studentEmail, status, adminRemarks]
    );

    return { id: result.insertId, subject, description, studentName, studentEmail, status, adminRemarks };
  }

  static async findAll() {
    const [rows] = await pool.execute(
      `SELECT id, subject, description, student_name AS studentName, student_email AS studentEmail, status, admin_remarks AS adminRemarks, created_at AS createdAt
       FROM complaints
       ORDER BY created_at DESC`
    );

    return rows;
  }

  static async findByStudentEmail(studentEmail) {
    const [rows] = await pool.execute(
      `SELECT id, subject, description, student_name AS studentName, student_email AS studentEmail, status, admin_remarks AS adminRemarks, created_at AS createdAt
       FROM complaints
       WHERE student_email = ?
       ORDER BY created_at DESC`,
      [studentEmail]
    );

    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      `SELECT id, subject, description, student_name AS studentName, student_email AS studentEmail, status, admin_remarks AS adminRemarks, created_at AS createdAt
       FROM complaints
       WHERE id = ?`,
      [id]
    );

    return rows[0] || null;
  }

  static async update(values, options = {}) {
    const { where = {} } = options;
    const id = where.id;

    if (!id) {
      return null;
    }

    const entries = Object.entries(values);
    const fields = entries.map(([key]) => `${key} = ?`).join(', ');
    const params = entries.map(([, value]) => value);
    params.push(id);

    await pool.execute(`UPDATE complaints SET ${fields} WHERE id = ?`, params);
    return this.findById(id);
  }

  static async updateStatus(id, status, adminRemarks) {
    await pool.execute(
      `UPDATE complaints
       SET status = ?, admin_remarks = ?
       WHERE id = ?`,
      [status, adminRemarks, id]
    );

    return this.findById(id);
  }
}

module.exports = Complaint;