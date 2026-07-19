const Complaint = require('../models/Complaint');

exports.submitComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.create({
      subject: req.body.subject,
      description: req.body.description,
      studentName: req.body.studentName || req.user?.name || 'Anonymous Student',
      studentEmail: req.body.studentEmail || req.user?.email || 'unknown@college.edu',
      status: req.body.status || 'pending',
      adminRemarks: req.body.adminRemarks || null,
    });

    res.status(201).json(complaint);
  } catch (err) { next(err); }
};

exports.getAllComplaints = async (req, res, next) => {
  try { res.json(await Complaint.findAll()); } catch (err) { next(err); }
};

exports.getStudentComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.findByStudentEmail(req.user.email);
    res.json(complaints);
  } catch (err) { next(err); }
};

exports.resolveComplaint = async (req, res, next) => {
  try {
    const updated = await Complaint.update(
      { status: req.body.status || 'resolved', adminRemarks: req.body.adminRemarks || null },
      { where: { id: req.params.id } }
    );
    res.json(updated || { message: 'Complaint resolved' });
  } catch (err) { next(err); }
};