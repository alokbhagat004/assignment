const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', index: true },
    builderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Builder', index: true },
    cityId: { type: mongoose.Schema.Types.ObjectId, ref: 'City', index: true },
    cityName: { type: String },
    builderName: { type: String },
    price: { type: Number, required: true, index: true },
    currency: { type: String, default: 'INR' },
    status: { type: String, enum: ['Ready to Move', 'Under Construction', 'New Launch'], index: true },
    propertyType: { type: String, enum: ['Apartment', 'Villa', 'Plot'], index: true },
    bhk: { type: Number },
    isLuxury: { type: Boolean, default: false, index: true },
    amenities: [{ type: String }],
    media: [{ url: String, type: { type: String, enum: ['image', 'video'] } }],
    createdAt: { type: Date, default: Date.now, index: true },
    updatedAt: { type: Date, default: Date.now }
});

propertySchema.index({ isLuxury: 1, price: -1 });

module.exports = mongoose.model('Property', propertySchema);
