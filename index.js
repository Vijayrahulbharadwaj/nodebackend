require("dotenv").config();

const express = require("express");
const connectDb = require("./config/db");
const itemRoutes = require("./router/productRoute");
const authRoutes = require("./router/authRouter");

const app = express();
const PORT = process.env.PORT || 3002;

connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.use("/api/v1", itemRoutes);
app.use("/api/v1/auth", authRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    app: "StockCraft Backend API",
    message: "Inventory CRUD service is running",
    routes: {
      items: "/api/v1/items",
      auth: "/api/v1/auth",
    },
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`StockCraft API running on port ${PORT}`);
});
