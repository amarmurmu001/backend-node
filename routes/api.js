const express = require('express');
const router = express.Router();
const { scanText } = require('../controllers/scanController');
const { generateReport } = require('../controllers/pdfController');
const Incident = require('../models/Incident');
const { getHistory, deleteHistory } = require('../controllers/historyController');

// Scan text endpoint – proxies to ML server
router.post('/scan', scanText);

// PDF Report
router.post('/report/pdf', generateReport);

// Report to NGO (stub – could email/log externally)
router.post('/report/ngo', async (req, res) => {
  const { text, label } = req.body;
  res.json({ success: true, message: 'Report submitted to our partner NGOs.' });
});

// History routes
router.get('/history', getHistory);
router.delete('/history/:id', deleteHistory);

// ── Stats endpoint (dashboard cards) ────────────────────────────────────────
router.get('/stats', async (req, res) => {
  try {
    const total      = await Incident.countDocuments();
    const toxic      = await Incident.countDocuments({ category: 'Toxicity' });
    const safe       = await Incident.countDocuments({ category: 'Safe' });
    const sarcastic  = await Incident.countDocuments({ isSarcastic: true });
    const critical   = await Incident.countDocuments({ severity: 'Critical' });
    const high       = await Incident.countDocuments({ severity: 'High' });

    // Category breakdown
    const categoryAgg = await Incident.aggregate([
      { $unwind: '$categories' },
      { $group: { _id: '$categories', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    // Harassment type breakdown
    const typeAgg = await Incident.aggregate([
      { $match: { harassmentType: { $ne: 'None' } } },
      { $group: { _id: '$harassmentType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: {
        total,
        toxic,
        safe,
        sarcastic,
        critical,
        high,
        categoryBreakdown: categoryAgg,
        typeBreakdown: typeAgg,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
