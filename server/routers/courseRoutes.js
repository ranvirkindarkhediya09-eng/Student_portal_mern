const express = require('express')
const controller = require('../controllers/courseController')

const router = express.Router()
router.get('/', controller.listCourses)
router.post('/', controller.createCourse)
router.put('/:id', controller.updateCourse)
router.delete('/:id', controller.deleteCourse)

module.exports = router
