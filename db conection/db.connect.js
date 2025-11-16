const mongoose = require("mongoose");
require("dotenv").config();

const MONGODB_URI = process.env.MONGODB_URI;

const initializeDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Database connected successfully.");
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

module.exports = { initializeDatabase };
