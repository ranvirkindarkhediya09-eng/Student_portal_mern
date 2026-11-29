const mongoose = require('mongoose')
const User = require('../models/User')

function invalidId(id) {
  return !mongoose.Types.ObjectId.isValid(id)
}

exports.listUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ name: 1 })
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getUser = async (req, res) => {
  try {
    if (invalidId(req.params.id)) return res.status(400).json({ message: 'Invalid user id' })
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body)
    res.status(201).json(user)
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Email or enrollment number already exists' })
    if (error.name === 'ValidationError' || error.name === 'TypeError') {
      return res.status(400).json({ message: error.message })
    }
    res.status(500).json({ message: error.message })
  }
}

exports.updateUser = async (req, res) => {
  try {
    if (invalidId(req.params.id)) return res.status(400).json({ message: 'Invalid user id' })
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Email or enrollment number already exists' })
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message })
    }
    res.status(500).json({ message: error.message })
  }
}

exports.deleteUser = async (req, res) => {
  try {
    if (invalidId(req.params.id)) return res.status(400).json({ message: 'Invalid user id' })
    const user = await User.findByIdAndDelete(req.params.id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json({ message: 'User deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
