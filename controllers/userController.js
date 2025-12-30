const Users = require('../models/user')
const bcrypt = require('bcrypt')
const { generateToken } = require('../utils/jwt')

exports.register = async (req, res) => {
  try {
    const {fullName,
        emailAddress,
        mobileNo,
        department,
        gender,
        password} = req.body
    
    const existingUsers = await Users.find({ emailAddress })
    if (existingUsers.length !== 0) {
      return res.json({ status: false, message: 'Account already exists !!' })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await Users.create({fullName,
        emailAddress,
        mobileNo,
        department,
        gender,
        password: hashedPassword,})

    const token = generateToken(user)
    res.json({ status: true, message: "registered successfully" })
  } catch (error) {
    console.log(error)
    res.json({ status: false, message: 'Internal server error' })
  }
}

exports.login = async (req, res) => {
  try {
    const { emailAddress, password } = req.body;

    const user = await Users.findOne({ emailAddress })
    if (!user) {
      return res.json({ status: false, message: 'User not found !!' })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.json({ status: false, message: 'Wrong password !!' })
    }

    const token = generateToken(user);
    res.json({ status: true, message:"login Successfully..!!" })
  } catch (error) {
    console.log(error)
    res.json({ status: false, message: 'Internal server error' })
}
}
