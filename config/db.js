const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    const mongoUrl =
      process.env.MONGO_URL ||
      "mongodb+srv://vijayrahul:Vijayrahul1234@cluster0.vhx8bci.mongodb.net/?appName=Cluster0";

    await mongoose.connect(mongoUrl);
    console.log("MongoDB connected for StockCraft API");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
