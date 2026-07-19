const Resource = require('../models/Resource');

exports.getResources = async (req, res, next) => {
  try { res.json(await Resource.findAll()); } catch (err) { next(err); }
};

exports.uploadResource = async (req, res, next) => {
  try { res.status(201).json(await Resource.create(req.body)); } catch (err) { next(err); }
};

exports.deleteResource = async (req, res, next) => {
  try {
    await Resource.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Resource removed' });
  } catch (err) { next(err); }
};