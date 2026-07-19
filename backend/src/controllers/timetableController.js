const Timetable = require('../models/Timetable');

exports.getTimetableByBatch = async (req, res, next) => {
  try {
    const data = await Timetable.findAll({ where: { batch: req.params.batch } });
    res.json(data);
  } catch (err) { next(err); }
};

exports.updateTimetable = async (req, res, next) => {
  try {
    const { batch, day, scheduleData } = req.body;
    const [record, created] = await Timetable.findOrCreate({
      where: { batch, day },
      defaults: { scheduleData }
    });
    if (!created) {
      record.scheduleData = scheduleData;
      await record.save();
    }
    res.json(record);
  } catch (err) { next(err); }
};