const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
    name: String,
    age: Number,
    sex: String,
    mobile: String,
    symptoms: [String], // Array of symptom IDs
    history: [String],
    isHighRisk: Boolean,
    prescriptionId: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Patient', PatientSchema);