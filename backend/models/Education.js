const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    fieldOfStudy: { type: String, default: '' },
    startDate: { type: Date, required: true },
    endDate: { type: Date }, 
    description: { type: String, default: '' },
    type: { type: String, enum: ['education', 'experience', 'certificate'], default: 'education' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Education', educationSchema);
