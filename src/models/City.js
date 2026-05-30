const mongoose = require('mongoose');

const citySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    state: { type: String },
    thumbnailURL: { type: String },

    // will update this by cron
    searchVolume: { type: Number, default: 0 },
    propertyViews: { type: Number, default: 0 },
    inquiries: { type: Number, default: 0 },
    trendingScore: { type: Number, default: 0, index: -1 }
});

module.exports = mongoose.model('City', citySchema);
