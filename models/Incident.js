const mongoose = require('mongoose');

const IncidentSchema = new mongoose.Schema({
  userId:          { type: String, default: 'anonymous' },
  text:            { type: String, required: true },
  category:        { type: String, default: 'Toxicity' },
  confidence:      { type: Number, required: true },
  // New v2 fields
  severity:        { type: String, default: 'None' },        // None | Low | Medium | High | Critical
  harassmentType:  { type: String, default: 'None' },        // Threat | Sexist | Slur | Sarcasm | etc.
  categories:      { type: [String], default: [] },          // All matched categories
  isSarcastic:     { type: Boolean, default: false },
  toxicKeywords:   { type: [String], default: [] },
  timestamp:       { type: Date, default: Date.now },
  location:        { type: String, default: 'Agra' },
  platform:        { type: String, default: 'Unknown' },     // e.g., Facebook, YouTube, Twitter
  postName:        { type: String, default: 'Unknown' },     // e.g., video title or post content snippet
});

module.exports = mongoose.model('Incident', IncidentSchema);
