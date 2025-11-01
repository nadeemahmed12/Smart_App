import express from "express";
import { login } from "../controllers/authController.js";
import { getLoggedInUser } from "../controllers/getLoggedInUser.js";
import { authMiddleware } from "../middlware/authMiddleware.js";

const router = express.Router();

// POST /api/auth/login
router.post("/auth/login", login);
//impersonation routes
router.get("/auth/me",authMiddleware,getLoggedInUser)
export default router;
