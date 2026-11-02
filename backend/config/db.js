const mongoose = require("mongoose");
async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB connected");
}
module.exports = connectDB;
