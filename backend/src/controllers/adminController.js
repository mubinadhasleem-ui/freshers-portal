const User = require('../models/User');

exports.getSystemMetrics = async (req, res, next) => {
  try {
    const systemStudentsCount = await User.count({ where: { role: 'student' } });
    res.json({ totalStudents: systemStudentsCount });
  } catch (err) { next(err); }
};