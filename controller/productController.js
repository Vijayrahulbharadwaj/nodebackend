const Product = require("../models/Product");

const sendServerError = (res, err) => {
  res.status(500).json({
    success: false,
    message: "Something went wrong while processing the request",
    error: err.message,
  });
};

exports.createItem = async (req, res) => {
  try {
    const item = await Product.create({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      stock: req.body.stock,
      image: req.file ? req.file.path : req.body.image,
    });

    res.status(201).json({
      success: true,
      message: "Inventory item created successfully",
      data: item,
    });
  } catch (err) {
    sendServerError(res, err);
  }
};

exports.getItems = async (req, res) => {
  try {
    const keyword = req.query.search || "";
    const filter = keyword
      ? {
          $or: [
            { name: { $regex: keyword, $options: "i" } },
            { category: { $regex: keyword, $options: "i" } },
          ],
        }
      : {};

    const items = await Product.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: items.length,
      data: items,
    });
  } catch (err) {
    sendServerError(res, err);
  }
};

exports.getItemById = async (req, res) => {
  try {
    const item = await Product.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Inventory item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    sendServerError(res, err);
  }
};

exports.updateItem = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const item = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Inventory item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inventory item updated successfully",
      data: item,
    });
  } catch (err) {
    sendServerError(res, err);
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const item = await Product.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Inventory item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Inventory item removed successfully",
      data: item,
    });
  } catch (err) {
    sendServerError(res, err);
  }
};

exports.addproduct = exports.createItem;
exports.getall = exports.getItems;
exports.getbyid = exports.getItemById;
