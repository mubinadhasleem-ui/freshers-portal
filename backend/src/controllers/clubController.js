const Club = require('../models/Club');

exports.getAllClubs = async (req, res, next) => {
  try { res.json(await Club.findAll()); } catch (err) { next(err); }
};

exports.createClub = async (req, res, next) => {
  try { res.status(201).json(await Club.create(req.body)); } catch (err) { next(err); }
};

exports.deleteClub = async (req, res, next) => {
  try {
    await Club.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Club profile removed' });
  } catch (err) { next(err); }
};