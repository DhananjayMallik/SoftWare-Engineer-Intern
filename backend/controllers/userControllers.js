
import User from "../models/User.js";

// Get all users for mock user selection
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("name role")
      .sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch users",
      error: error.message
    });
  }
};
