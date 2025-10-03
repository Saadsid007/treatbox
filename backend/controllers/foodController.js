import FoodItem from "../models/FoodItem.js";
import { v2 as cloudinary } from "cloudinary";

// GET all food items
// GET paginated food items
export const getFoodItems = async (req, res) => {
  try {
    // Query parameters
    const page = parseInt(req.query.page) || 1;       // Current page
    const limit = parseInt(req.query.limit) || 12;    // Items per page
    const skip = (page - 1) * limit;

    // Filters
    const { search, category, foodType } = req.query;

    let filter = {};

    // Search by name
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Filter by Veg/Non-Veg
    if (foodType === "veg") {
      filter["foodType.isVeg"] = true;
    } else if (foodType === "nonveg") {
      filter["foodType.isNonVeg"] = true;
    }

    // Fetch data
    const foodItems = await FoodItem.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // Total count for frontend
    const total = await FoodItem.countDocuments(filter);

    res.json({
      foodItems,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET all unique categories
export const getFoodCategories = async (req, res) => {
  try {
    // Using distinct to get unique category values, and filtering out empty/null values
    const categories = await FoodItem.distinct("category");
    res.json(categories.filter(c => c));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET featured food items
export const getFeaturedFoodItems = async (req, res) => {
  try {
    // Fetch up to 6 featured items
    const foodItems = await FoodItem.find({ isFeatured: true }).limit(6);
    res.json(foodItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD new food item
export const addFoodItem = async (req, res) => {
  try {
    const { name, price, category, foodType, image, description } = req.body;

    // Basic validation
    if (!name || !price || !category || !image || !description) {
      return res.status(400).json({ message: "Please provide all required fields: name, price, category, image, and description." });
    }

    const uploadImg = await cloudinary.uploader.upload(image, {
      folder: 'treatbox-menu',
      overwrite: true,
    });

    const newFood = new FoodItem({
      name,
      price,
      category,
      foodType,
      image: uploadImg.secure_url,
      image_public_id: uploadImg.public_id,
      description,
    });


    const savedFood = await newFood.save();
    res.status(201).json(savedFood);
  } catch (error) {
    console.error("Error adding food item:", error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE food item by ID
export const deleteFoodItem = async (req, res) => {
  try {
    const { id } = req.params;
    const foodItem = await FoodItem.findById(id);

    if (!foodItem) {
      return res.status(404).json({ message: "Food item not found" });
    }

    // Delete image from Cloudinary
    if (foodItem.image_public_id) {
      await cloudinary.uploader.destroy(foodItem.image_public_id);
    }

    // Delete item from database
    await FoodItem.findByIdAndDelete(id);

    res.json({ message: "Food item and associated image deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
