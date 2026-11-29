const mongoose = require('mongoose')
const Course = require('../models/Course')

exports.listCourses = async (req, res) => {
  try {
    const filter = {}
    if (req.query.program) filter.program = req.query.program
    if (req.query.semester) filter.semester = Number(req.query.semester)
    const courses = await Course.find(filter).sort({ code: 1 })
    res.json(courses)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body)
    res.status(201).json(course)
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Course code already exists' })
    if (error.name === 'ValidationError' || error.name === 'TypeError') {
      return res.status(400).json({ message: error.message })
    }
    res.status(500).json({ message: error.message })
  }
}

exports.updateCourse = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course id' })
    }
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!course) return res.status(404).json({ message: 'Course not found' })
    res.json(course)
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Course code already exists' })
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message })
    }
    res.status(500).json({ message: error.message })
  }
}

exports.deleteCourse = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid course id' })
    }
    const course = await Course.findByIdAndDelete(req.params.id)
    if (!course) return res.status(404).json({ message: 'Course not found' })
    res.json({ message: 'Course deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
