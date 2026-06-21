import { Router } from "express";
import { 
    handleCreateNewProduct, 
    handleGetAllProducts, 
    handleGetProductById,
    handleUpdateProduct,
    handleDeleteProduct,
    handleGetMenProduct, 
    handleGetWomenProduct, 
    handleGetKidsProduct, 
    handleSliderProducts 
} from "../controllers/product.controller.js";
import { protect, admin } from "../middlewares/auth.middleware.js";

const router = Router();

// Public routes
router.get("/", handleGetAllProducts);
router.get("/slider", handleSliderProducts);
router.get("/men", handleGetMenProduct);
router.get("/women", handleGetWomenProduct);
router.get("/kids", handleGetKidsProduct);
router.get("/:id", handleGetProductById);

// Protected Admin routes
router.post("/", protect, admin, handleCreateNewProduct);
router.put("/:id", protect, admin, handleUpdateProduct);
router.delete("/:id", protect, admin, handleDeleteProduct);

export default router;