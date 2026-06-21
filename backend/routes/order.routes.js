import express from "express";
import { 
    createOrder, 
    getOrderById, 
    updateOrderToPaid, 
    getMyOrders, 
    getAllOrders,
    updateOrderToDelivered,
    getDashboardStats
} from "../controllers/order.controller.js";
import { protect, admin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/myorders", protect, getMyOrders);
router.get("/", protect, admin, getAllOrders);
router.get("/stats", protect, admin, getDashboardStats);
router.get("/:id", protect, getOrderById);
router.put("/:id/pay", protect, updateOrderToPaid);
router.put("/:id/deliver", protect, admin, updateOrderToDelivered);

export default router;
