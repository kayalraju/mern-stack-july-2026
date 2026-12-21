const mongoose = require("mongoose");
const asyncHandler = require("../utils/asyncHandler");
const Product = require("../models/product.model");
const AppError = require("../utils/AppError");

class ProductController {
  createProduct = asyncHandler(async (req, res) => {
    const { name, description, price, stock, category } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  });

  getAllProducts = asyncHandler(async (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

    const skip = (page - 1) * limit;

    const filter = {};

    // Search by product name
    if (req.query.search) {
      const search = req.query.search.trim();

      if (search) {
        filter.name = {
          $regex: search,
          $options: "i",
        };
      }
    }

    // Filter by category
    if (req.query.category) {
      filter.category = req.query.category.trim();
    }

    // Filter by active status
    if (req.query.isActive !== undefined) {
      if (!["true", "false"].includes(req.query.isActive)) {
        throw new AppError("Invalid isActive filter", 400);
      }

      filter.isActive = req.query.isActive === "true";
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Product.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      data: products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  });

  getProductById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      throw new AppError("Invalid product ID", 400);
    }

    const product = await Product.findById(id).lean();

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: product,
    });
  });

  updateProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      throw new AppError("Invalid product ID", 400);
    }

    const allowedFields = [
      "name",
      "description",
      "price",
      "stock",
      "category",
      "isActive",
    ];

    const updates = Object.keys(req.body);

    if (updates.length === 0) {
      throw new AppError("At least one field is required", 400);
    }

    const invalidFields = updates.filter(
      (field) => !allowedFields.includes(field),
    );

    if (invalidFields.length > 0) {
      throw new AppError(`Invalid fields: ${invalidFields.join(", ")}`, 400);
    }

    const product = await Product.findByIdAndUpdate(
      id,
      { $set: req.body },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  });

  deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      throw new AppError("Invalid product ID", 400);
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      throw new AppError("Product not found", 404);
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  });
}

module.exports = new ProductController();
