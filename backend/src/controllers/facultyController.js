const Faculty = require('../models/Faculty');

exports.getDirectory = async (req, res, next) => {
  try { res.json(await Faculty.findAll()); } catch (err) { next(err); }
};

exports.addFaculty = async (req, res, next) => {
  try { res.status(201).json(await Faculty.create(req.body)); } catch (err) { next(err); }
};

exports.removeFaculty = async (req, res, next) => {
  try {
    await Faculty.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Faculty record dropped' });
  } catch (err) { next(err); }
};