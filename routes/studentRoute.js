const express = require('express')
const router = express.Router()

const studentController = require('../controllers/studentController')

router.post('/add-student', studentController.addStudent)

router.get('/get-student',studentController.getStudents)

router.delete('/delete-student/:id', studentController.deleteStudent)

router.put('/update-student/:id', studentController.updateStudent)

module.exports = router