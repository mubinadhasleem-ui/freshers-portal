const Announcement = require('../models/Announcement');

exports.getAnnouncements = async (req, res, next) => {
  try { res.json(await Announcement.findAll({ order: [['createdAt', 'DESC']] })); } catch (err) { next(err); }
};

exports.postAnnouncement = async (req, res, next) => {
  try { res.status(201).json(await Announcement.create(req.body)); } catch (err) { next(err); }
};

exports.removeAnnouncement = async (req, res, next) => {
  try {
    await Announcement.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Announcement deleted' });
  } catch (err) { next(err); }
};