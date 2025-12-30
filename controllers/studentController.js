const Student = require('../models/student')


exports.addStudent = async (req, res) => {
  try {
    const { fullName, 
        rollNo,
         email, 
         mobile, 
         department, 
         year, 
         gender } = req.body
    await Student.create({ fullName,
         rollNo, 
         email,
          mobile, 
          department,
           year,
            gender })
    res.json({ status: true, message: 'Student added successfully !!' })
  } catch (error) {
    console.log('Error:', error)
    res.json({ status: false, message: 'Internal server error' })
  }
}

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find()
    res.json(students)
  } catch (error) {
    console.log('Error:', error)
    res.json({ status: false, message: 'Internal server error' })
  }
}


exports.updateStudent = async (req, res) => {
  try {
    const id = req.params.id
    const { fullName, 
        rollNo, 
        email,
         mobile,
          department, 
          year,
           gender } = req.body
    await Student.findByIdAndUpdate(id, { fullName, 
        rollNo, 
        email,
         mobile, 
        department,
         year, 
        gender }, { new: true })
    res.json({ status: true, message: 'Student updated successfully !!' })
  } catch (error) {
    console.log('Error:', error)
    res.json({ status: false, message: 'Internal server error' })
  }
}


exports.deleteStudent = async (req, res) => {
  try {
    const id = req.params.id
    await Student.findByIdAndDelete(id)
    res.json({ status: true, message: 'Student deleted successfully !!' })
  } catch (error) {
    console.log('Error:', error)
    res.json({ status: false, message: 'Internal server error' })
}
}
