const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    builderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Builder', index: true },
    cityId: { type: mongoose.Schema.Types.ObjectId, ref: 'City', index: true },
    builderName: { type: String },
    cityName: { type: String },
    isFeatured: { type: Boolean, default: false, index: true },
    launchDate: { type: Date, index: true },
    possessionDate: { type: Date },
    status: { type: String, enum: ['Completed', 'Under Construction', 'New Launch'] },
    media: [{ url: String, type: { type: String } }],
    minPrice: { type: Number },
    maxPrice: { type: Number },
    createdAt: { type: Date, default: Date.now, index: true },
    updatedAt: { type: Date, default: Date.now, index: true }
});

projectSchema.index({ isFeatured: 1, updatedAt: -1 });

module.exports = mongoose.model('Project', projectSchema);
