import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://sneha:SNEHA@cluster0.lcq3t.mongodb.net/food-del').then(() => console.log("DB Connected"));
}
