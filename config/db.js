const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    mongoose.connect(`${process.env.MONGODB_URL}`);
    console.log("mongoDB local connected");
  } catch (err) {
    console.log("mongo connection error :", err);
    process.exit(1);
  }
};
module.exports = connectDB;
