import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import foodModel from "../models/foodModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✔ Place Order (with stock reduction)
const placeOrder = async (req, res) => {
    const frontend_url = "http://localhost:5173";
    try {
        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address,
        });

        await newOrder.save();

        // 🔥 Reduce stock after placing order
        for (const item of req.body.items) {
            const food = await foodModel.findById(item.foodId);
            if (food && food.stock > 0) {
                const updatedStock = Math.max(food.stock - item.quantity, 0);
                await foodModel.findByIdAndUpdate(item.foodId, { stock: updatedStock });
            }
        }

        // Clear user's cart after order
        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

        // Stripe Checkout
        const line_items = req.body.items.map((item) => ({
            price_data: {
                currency: "inr",
                product_data: {
                    name: item.name,
                },
                unit_amount: item.price * 100,
            },
            quantity: item.quantity,
        }));

        // Add Delivery Charges
        line_items.push({
            price_data: {
                currency: "inr",
                product_data: {
                    name: "Delivery Charges",
                },
                unit_amount: 5 * 100,
            },
            quantity: 1,
        });

        const session = await stripe.checkout.sessions.create({
            line_items: line_items,
            mode: "payment",
            success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
        });

        res.json({ success: true, session_url: session.url });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

// ✔ Verify Order (called after payment)
const verifyOrder = async (req, res) => {
    const { orderId, success } = req.body;
    try {
        if (success === "true") {
            await orderModel.findByIdAndUpdate(orderId, { payment: true });
            res.json({ success: true, message: "Payment successful" });
        } else {
            await orderModel.findByIdAndDelete(orderId);
            res.json({ success: false, message: "Payment failed, order removed" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

// ✔ Get Orders of a User
const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ userId: req.body.userId });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

// ✔ Admin: List All Orders
const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ status: { $ne: "Cancelled" } }); // Exclude cancelled
        res.json({ success: true, data: orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

// ✔ Admin: Update Order Status
const updateStatus = async (req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, { status: req.body.status });
        res.json({ success: true, message: "Order status updated" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};
// ✔ Cancel Order
const cancelOrder = async (req, res) => {
    try {
        const order = await orderModel.findById(req.body.orderId);
        if (!order || order.status === "Cancelled") {
            return res.json({ success: false, message: "Order not found or already cancelled" });
        }

        // Restore stock
        for (const item of order.items) {
            const food = await foodModel.findById(item.foodId);
            if (food) {
                const updatedStock = food.stock + item.quantity;
                await foodModel.findByIdAndUpdate(item.foodId, { stock: updatedStock });
            }
        }

        // Update order status to "Cancelled"
        await orderModel.findByIdAndUpdate(req.body.orderId, { status: "Cancelled" });

        res.json({ success: true, message: "Order cancelled successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error cancelling order" });
    }
};


// ✅ Export all functions
export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus, cancelOrder };
