const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
} = require("../controller/productController");
const express = require("express");
const multer = require("multer");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const cleanName = file.originalname.replace(/\s+/g, "-").toLowerCase();
    cb(null, `${Date.now()}-${cleanName}`);
  },
});

const upload = multer({ storage });

router
  .route("/items")
  .post(upload.single("image"), createItem)
  .get(getItems);

router
  .route("/items/:id")
  .get(getItemById)
  .patch(upload.single("image"), updateItem)
  .delete(deleteItem);

router.post("/add/product", upload.single("image"), createItem);
router.get("/get/products", getItems);
router.get("/get/products/:id", getItemById);
router.put("/update/products/:id", upload.single("image"), updateItem);
router.delete("/del/products/:id", deleteItem);

module.exports = router;
