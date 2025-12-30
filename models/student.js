const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    rollNo: {
        type: Number,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true
    },
    mobile: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    }

})

module.exports = mongoose.model('students', studentSchema)
