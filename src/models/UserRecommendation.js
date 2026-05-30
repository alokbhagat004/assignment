const mongoose = require('mongoose');

const userRecommendationSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    recommendedProperties: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Property' }],
    lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UserRecommendation', userRecommendationSchema);
