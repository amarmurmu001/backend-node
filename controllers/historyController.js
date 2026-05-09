const asyncHandler = require('express-async-handler');
const Incident = require('../models/Incident');

const getHistory = asyncHandler(async (req, res) => {
  const incidents = await Incident.find().sort({ timestamp: -1 });
  res.json({ success: true, data: incidents });
});

const deleteHistory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const incident = await Incident.findById(id);

  if (!incident) {
    res.status(404);
    throw new Error('Incident not found');
  }

  await incident.deleteOne();
  res.json({ success: true, message: 'Incident removed' });
});

module.exports = {
  getHistory,
  deleteHistory
};
