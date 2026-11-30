
import mongoose from "mongoose";
import Book from "../models/Book.js";
// Member Features : 
// 1. Fetch / browse all books
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ title: 1 });

    res.status(200).json({
      success: true,
      count: books.length,
      books,
      message: "Books fetched successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch the book details",
      error: error.message
    });
  }
};

// 2. Search books by title or author
export const searchBooks = async (req, res) => {
  try {
    // here list out all the query
    const { search } = req.query;

    // Check whether the search keyword is provided
    if (!search || !search.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a search keyword"
      });
    }

    // Search by title or author
    const books = await Book.find({
      $or: [
        { title: { $regex: search.trim(), $options: "i" } },
        { author: { $regex: search.trim(), $options: "i" } }
      ]
    }).sort({ title: 1 });

    res.status(200).json({
      success: true,
      count: books.length,
      books
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to search books",
      error: error.message
    });
  }
};

// 3. Get a single book information detils by ID
export const getSingleBook = async (req, res) => {
  try {
    // Fetch book ID from URL parameters
    const { id } = req.params;

    // Validate MongoDB book ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Book ID"
      });
    }

    // Find the book in MongoDB
    const book = await Book.findById(id);

    // Check if the book exists
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    // Return the book details
    res.status(200).json({
      success: true,
      message: "Book fetched successfully!",
      book
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch the book details",
      error: error.message
    });
  }
};
