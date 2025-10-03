import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: String, required: true },
    category: { type: String, required: true }, // starters, main course, etc.
    foodType: {
      type: {
        isVeg: { type: Boolean, required: true },
        isNonVeg: { type: Boolean, required: true },
      },
      required: true,
      validate: {
        validator: function (v) {
          // An item cannot be both veg and non-veg, and at least one must be true.
          return (v.isVeg || v.isNonVeg) && !(v.isVeg && v.isNonVeg);
        },
        message: "Food item must be either veg or non-veg, but not both.",
      },
    }, // veg or non-veg
    image: { type: String, required: true },
    image_public_id: { type: String, required: true },
    description: { type: String, default: "" },
    isFeatured: { type: Boolean, default: false }, // For homepage popular dishes
  },
  { timestamps: true }
);

const FoodItem = mongoose.model("FoodItem", foodSchema);
export default FoodItem;
