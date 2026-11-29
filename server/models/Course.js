const mongoose = require('mongoose')

// Each course belongs to a program and semester.
const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, trim: true },
  title: { type: String, required: true, trim: true },
  program: { type: String, required: true, trim: true },
  semester: { type: Number, required: true, min: 1 },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  status: {
    type: String,
    enum: ['In progress', 'Almost done', 'Completed'],
    default: 'In progress',
  },
}, { timestamps: true })

module.exports = mongoose.model('Course', courseSchema)
