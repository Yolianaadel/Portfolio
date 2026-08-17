const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    title: { type: String, required: true }, 
    bio: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    location: { type: String },
    profileImage: { type: String, default: '' },
    cvFile: { type: String, default: '' },
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      facebook: { type: String, default: '' },
      website: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('About', aboutSchema);
