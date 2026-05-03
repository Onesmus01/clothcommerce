import orderModel from '../models/orderModel.js';
import Stripe from 'stripe';
import userModel from '../models/userModel.js';

// Global variables
const currency = 'kes'; 
const delivery_charges = 1000; 

// Initialize Stripe (ensure the secret key exists)
if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Stripe secret key is missing in environment variables.");
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Placing orders using COD method
const placeOrder = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const orderData = {
            userId,
            items,
            amount,
            paymentMethod: "COD",
            address,
            payment: false,
            status: "Pending",
            date: Date.now()
        };

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        // Clear user's cart
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        res.json({ success: true, message: "Order placed successfully" });
    } catch (error) {
        console.error("Error placing order:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Placing orders using Stripe
const placeOrderStripe = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const { origin } = req.headers;

        const orderData = {
            userId,
            items,
            amount,
            paymentMethod: "Stripe",
            address,
            payment: false,
            status: "Pending",
            date: Date.now()
        };

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        // Create line items for Stripe checkout
        const line_items = items.map(item => ({
            price_data: {
                currency,
                product_data: { name: item.name },
                unit_amount: item.price * 100 // Convert to cents
            },
            quantity: item.quantity
        }));

        // Add delivery charge
        line_items.push({
            price_data: {
                currency,
                product_data: { name: "Delivery Charges" },
                unit_amount: delivery_charges
            },
            quantity: 1
        });

        // Create Stripe session
        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            payment_method_types: ["card"],
            line_items,
            mode: "payment"
        });

        res.json({ success: true, session_url: session.url });
    } catch (error) {
        console.error("Error placing order:", error);
        res.status(500).json({ success: false, message: "Error placing order" });
    }
};

//verify stripe
const verifyStripe = async(req,res)=> {
    const {orderId,success,userId} = req.body
    try {
        if(success === "true"){
            await orderModel.findByIdAndUpdate(orderId,{payment: true})
            await userModel.findByIdAndUpdate(userId,{cartData: {}})
            res.json({success:true})
        } else {
            await orderModel.findByIdAndDelete(orderId)
            res.json({success: false})
        }
    } catch (error) {
         console.error("Error placing order:", error);
        res.status(500).json({ success: false, message: "Error placing order" });
    }
    }

// Placeholder for Razorpay integration
const placeOrderRazorpay = async (req, res) => {
    res.status(501).json({ success: false, message: "Razorpay integration pending" });
};

// Get all orders for admin panel
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({ success: true, orders });
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Get user-specific orders
const userOrders = async (req, res) => {
    try {
        const { userId } = req.body;
        const orders = await orderModel.find({ userId });
        res.json({ success: true, orders });
    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// Update order status
const updateStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        await orderModel.findByIdAndUpdate(orderId, { status });
        res.json({ success: true, message: "Order status updated successfully" });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus,verifyStripe };
