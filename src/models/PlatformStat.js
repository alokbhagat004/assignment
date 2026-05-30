const mongoose = require('mongoose');

const platformStatSchema = new mongoose.Schema({
    _id: { type: String, default: 'global_stats' },
    totalListings: { type: Number, default: 0 },
    citiesCovered: { type: Number, default: 0 },
    registeredUsers: { type: Number, default: 0 },
    projectsDelivered: { type: Number, default: 0 },
    lastUpdatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PlatformStat', platformStatSchema);
