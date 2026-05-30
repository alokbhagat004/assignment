const mongoose = require('mongoose');

const builderSchema = new mongoose.Schema({
    name: { type: String, required: true },
    logo: { type: String },
    establishedYear: { type: Number },

    // will update this by cron
    totalProjects: { type: Number, default: 0 },
    deliveredProjects: { type: Number, default: 0 },
    rankScore: { type: Number, default: 0, index: -1 }
});

module.exports = mongoose.model('Builder', builderSchema);
