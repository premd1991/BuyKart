import { Router } from "express";
import { 
    handleCreateNewUser, 
    handleLoginUser, 
    handleLogoutUser, 
    handleUpdateUser, 
    handleDeleteUser,
    handleGetAllUsers,
    handleAdminDeleteUser
} from "../controllers/user.controller.js"; 
import { protect, admin } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", handleCreateNewUser);
router.post("/login", handleLoginUser);
router.get("/logout", protect, handleLogoutUser);

router.route("/profile")
    .put(protect, handleUpdateUser)
    .delete(protect, handleDeleteUser);

router.get("/", protect, admin, handleGetAllUsers);
router.delete("/:id", protect, admin, handleAdminDeleteUser);

export default router;