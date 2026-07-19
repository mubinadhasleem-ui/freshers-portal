const Scholarship = require('../models/Scholarship');

exports.getScholarships = async (req, res, next) => {
  try { res.json(await Scholarship.findAll()); } catch (err) { next(err); }
};

exports.addScholarship = async (req, res, next) => {
  try { res.status(201).json(await Scholarship.create(req.body)); } catch (err) { next(err); }
};