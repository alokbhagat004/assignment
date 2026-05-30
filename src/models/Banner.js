const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
    title: { type: String, required: true },
    imageUrl: { type: String, required: true },
    targetUrl: { type: String },
    priority: { type: Number, default: 10 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true, index: true },
});

bannerSchema.index({ isActive: 1, startDate: -1, endDate: 1, priority: 1 });
module.exports = mongoose.model('Banner', bannerSchema);
