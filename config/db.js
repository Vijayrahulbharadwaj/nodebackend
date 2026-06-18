const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;

    if (!mongoUrl) {
      throw new Error("MONGO_URL is not defined in the environment");
    }

    await mongoose.connect(mongoUrl);
    console.log("MongoDB connected for StockCraft API");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
