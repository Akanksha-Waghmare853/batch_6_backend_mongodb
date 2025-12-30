const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const connectDB = require('./utils/connection')
const studentRoute = require('./routes/studentRoute')
const userRoute= require('./routes/userRoute')

const server = express()

server.use(bodyParser.json())
server.use(cors())


server.use('/student', studentRoute)
server.use('/api', userRoute)

connectDB()

server.listen(7775, () => {
  console.log('Server started listening on port 7775')
})