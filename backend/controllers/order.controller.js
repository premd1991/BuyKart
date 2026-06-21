import Order from "../models/order.model.js";
import User from "../models/user.model.js";
import Product from "../models/product.model.js";

export async function createOrder(req, res) {
    try {
        const {
            orderItems,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            paymentResult,
        } = req.body;

        if (orderItems && orderItems.length === 0) {
            return res.status(400).json({ message: "No order items" });
        }

        const isPaid = paymentResult && (paymentResult.status === "Paid" || paymentResult.status === "success");

        const order = new Order({
            orderItems,
            user: req.user?._id || req.body.userId, // Fallback if auth is not fully set
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            isPaid,
            paidAt: isPaid ? Date.now() : undefined,
            paymentResult: paymentResult || undefined,
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function getOrderById(req, res) {
    try {
        const order = await Order.findById(req.params.id).populate("user", "firstName lastName email");
        if (!order) return res.status(404).json({ message: "Order not found" });
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function updateOrderToPaid(req, res) {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            order.isPaid = true;
            order.paidAt = Date.now();
            order.paymentResult = {
                id: req.body.id,
                status: req.body.status,
                update_time: req.body.update_time,
                email_address: req.body.email_address,
            };

            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: "Order not found" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function getMyOrders(req, res) {
    try {
        const orders = await Order.find({ user: req.user?._id });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function getAllOrders(req, res) {
    try {
        const orders = await Order.find({}).populate("user", "firstName lastName");
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function updateOrderToDelivered(req, res) {
    try {
        const order = await Order.findById(req.params.id);
        if (order) {
            order.isDelivered = true;
            order.deliveredAt = Date.now();
            order.status = "Delivered";

            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: "Order not found" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function getDashboardStats(req, res) {
    try {
        const totalOrders = await Order.countDocuments({});
        const totalProducts = await Product.countDocuments({});
        const totalUsers = await User.countDocuments({ role: "user" });

        const paidOrders = await Order.find({ isPaid: true });
        const totalSales = paidOrders.reduce((acc, order) => acc + order.totalPrice, 0);

        res.status(200).json({
            totalOrders,
            totalProducts,
            totalUsers,
            totalSales
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

