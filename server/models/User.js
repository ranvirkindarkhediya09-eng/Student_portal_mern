const mongoose = require('mongoose')

// One document stores one student's portal profile.
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  course: { type: String, required: true, trim: true },
  enrollmentNumber: { type: String, required: true, unique: true, trim: true },
  phone: { type: String, required: true, match: /^[0-9]{10}$/ },
  semester: { type: Number, default: 1, min: 1 },
}, { timestamps: true })

module.exports = mongoose.model('User', userSchema)
