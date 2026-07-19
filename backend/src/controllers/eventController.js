const Event = require('../models/Event');

exports.getAllEvents = async (req, res, next) => {
  try { res.json(await Event.findAll()); } catch (err) { next(err); }
};

exports.createEvent = async (req, res, next) => {
  try { res.status(201).json(await Event.create(req.body)); } catch (err) { next(err); }
};

exports.deleteEvent = async (req, res, next) => {
  try {
    await Event.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Event deleted successfully' });
  } catch (err) { next(err); }
};