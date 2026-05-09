const asyncHandler = require('express-async-handler');
const mlService = require('../services/mlService');
const Incident = require('../models/Incident');

const scanText = asyncHandler(async (req, res) => {
  const { text, platform, postName } = req.body;
  if (!text || !text.trim()) {
    res.status(400);
    throw new Error('Please provide text to scan');
  }

  // Proxy to Python ML server
  const mlResult = await mlService.predictToxicity(text);

  // Persist enriched incident record
  await Incident.create({
    text,
    category:       mlResult.label === 'Toxic' ? 'Toxicity' : 'Safe',
    confidence:     mlResult.confidence,
    severity:       mlResult.severity       || 'None',
    harassmentType: mlResult.harassment_type|| 'None',
    categories:     mlResult.categories     || [],
    isSarcastic:    mlResult.is_sarcastic   || false,
    toxicKeywords:  mlResult.toxic_keywords || [],
    platform:       platform || 'Unknown',
    postName:       postName || 'Unknown',
  });

  res.json({ success: true, data: mlResult });
});

module.exports = { scanText };
