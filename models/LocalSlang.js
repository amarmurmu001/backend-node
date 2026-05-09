const mongoose = require('mongoose');

const LocalSlangSchema = new mongoose.Schema({
  word: { type: String, required: true, unique: true },
  weight: { type: Number, default: 1.0 },
  category: { type: String, default: 'Abusive' }
});

module.exports = mongoose.model('LocalSlang', LocalSlangSchema);
