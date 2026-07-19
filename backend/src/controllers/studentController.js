const User = require('../models/User');

exports.getProfile = async (req, res, next) => {
  try {
    const student = await User.findByPk(req.user.id, { attributes: ['id', 'name', 'email', 'role'] });
    res.json(student);
  } catch (err) { next(err); }
};