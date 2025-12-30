const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://waghmareakanksha853_db_user:Akanksha%40123@cluster0.4lmltti.mongodb.net/?appName=Cluster0')
        console.log('Database connected !!')
    } catch (error) {
        console.log('Failed to connect !!')
    }
}

module.exports = connectDB