
import express from "express";

import {
  getAllUsers
} from "../controllers/userControllers.js";

const router = express.Router();

// Get all users
router.get("/", getAllUsers);

export default router;
