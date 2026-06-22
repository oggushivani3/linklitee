const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true
  },
  shortCode: {
    type: String,
    required: true,
    unique: true
  },
  customAlias: {
    type: String,
    unique: true,
    sparse: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  clicks: {
    type: Number,
    default: 0
  },
  clicksHistory: [{
    timestamp: { type: Date, default: Date.now },
    ip: String
  }]
}, {
  timestamps: true
});

const Url = mongoose.model('Url', urlSchema);
module.exports = Url;
