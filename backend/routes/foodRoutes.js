import express from "express";
import { getFoodItems, addFoodItem, deleteFoodItem, getFeaturedFoodItems, getFoodCategories } from "../controllers/foodController.js";
import { protect, adminCheck } from "../middleware/authMiddleware.js"

const router = express.Router();

// @desc    Fetch all food items
// @route   GET /api/foods
router.get("/", getFoodItems);

// @desc    Fetch featured food items
// @route   GET /api/foods/featured
router.get('/featured', getFeaturedFoodItems);

// @desc    Fetch all unique categories
// @route   GET /api/foods/categories
router.get('/categories', getFoodCategories);

// @desc    Add a new food item
// @route   POST /api/foods
router.post("/", protect, adminCheck, addFoodItem);

// @desc    Delete a food item
// @route   DELETE /api/foods/:id
router.delete("/:id", protect, adminCheck, deleteFoodItem);

export default router;
