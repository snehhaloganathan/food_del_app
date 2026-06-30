import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import { response } from "express";

//login user
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User does not exist!" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Password doesn't match!" });
        }
        const token = createToken(user._id);
        res.json({ success: true, token });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET);
};

const registerUser = async (req, res) => {
    const { name, password, email, phone } = req.body;
    try {
        //checking if user already exists
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists! Please login." });
        }

        // Backend validation
        if (!/^[a-zA-Z0-9._%+-]+@(gmail\.com|email\.com)$/.test(email)) {
            return res.json({ success: false, message: "Please enter a valid email!" });
        }

        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)) {
            return res.json({ success: false, message: "Password must be at least 8 characters, include 1 uppercase, 1 lowercase, 1 number, and 1 special character." });
        }

        if (!/^[A-Za-z\s]+$/.test(name)) {
            return res.json({ success: false, message: "Enter a valid name" });
        }

        if (!/^\d{10}$/.test(phone)) {
            return res.json({ success: false, message: "Phone number must be exactly 10 digits." });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name,
            email,
            phone,
            password: hashedPassword
        });

        const user = await newUser.save();
        const token = createToken(user._id);
        res.json({ success: true, token });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error registering user" });
    }
};

// ✅ New controller - Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find({}, { password: 0, cartData: 0, __v: 0 }); // Exclude sensitive data
        res.json({ success: true, users });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Failed to fetch users." });
    }
};

export { loginUser, registerUser, getAllUsers };
