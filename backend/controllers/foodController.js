import foodModel from "../models/foodModel.js";
import fs from 'fs';

// Add food item
const addFood = async (req, res) => {
    try {
        let image_filename = req.file.filename;

        const food = new foodModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: image_filename,
            stock: req.body.stock // Stock added here correctly
        });

        await food.save();
        res.json({ success: true, message: "Food Added" });

    } catch (error) {
        console.error("Add Food Error:", error);
        res.json({ success: false, message: "Error adding food item" });
    }
};

// List all food items
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods });
    } catch (error) {
        console.error("List Food Error:", error);
        res.json({ success: false, message: "Error fetching food items" });
    }
};

// Remove food item
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);
        if (food?.image) {
            fs.unlink(`uploads/${food.image}`, () => { });
        }

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food removed" });

    } catch (error) {
        console.error("Remove Food Error:", error);
        res.json({ success: false, message: "Error removing food item" });
    }
};

//edit food
const editFood = async (req, res) => {
    try {
        const { id, name, description, price, category, stock } = req.body;
        let updateData = { name, description, price, category, stock };

        // If a new image is uploaded
        if (req.file) {
            const food = await foodModel.findById(id);
            fs.unlink(`uploads/${food.image}`, () => { });
            updateData.image = req.file.filename;
        }

        await foodModel.findByIdAndUpdate(id, updateData);
        res.json({ success: true, message: "Food updated successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error updating food" });
    }
};

export { addFood, listFood, removeFood, editFood };
