/* Borrow an available book.
• Open a "My borrowed books" page showing each active loan, its due date and whether it is overdue.
• Return a borrowed book.*/

import mongoose from "mongoose";
import User from "../models/User.js";
import Book from "../models/Book.js";
import Loan from "../models/Loan.js";
// Member features :
// 1.Borrow a book
export const borrowBook = async (req, res) => {
  // i want only on active loans -->
  const session = await mongoose.startSession();

  try {
    // fetch the userId and bookId that i want to borrow in which book
    const { userId, bookId } = req.body;

    // Check whether both IDs are provided or not
    if (!userId || !bookId) {
      return res.status(400).json({
        success: false,
        message: "User ID and Book ID are required",
      });
    }

    // Validate both ID'S
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(bookId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid User ID or Book ID",
      });
    }
    // if both id are valid then -> get response
    let responseData;

    // Use a transaction to keep database updates consistent
    await session.withTransaction(async () => {
      // Find the member
      const user = await User.findById(userId).session(session);
      // if the user not found
      if (!user || user.role !== "member") {
        const error = new Error("Valid member not found");
        error.statusCode = 404;
        throw error;
      }

      // Find the book that required for borrowed
      const book = await Book.findById(bookId).session(session);
      // if the book is not found
      if (!book) {
        const error = new Error("Book not found");
        error.statusCode = 404;
        throw error;
      }

      // Count active loans of this member
      const activeLoans = await Loan.countDocuments({
        userId,
        returnedAt: null,
      }).session(session);

      if (activeLoans >= 3) {
        const error = new Error("You can borrow a maximum of 3 active books");
        error.statusCode = 400;
        throw error;
      }
      // after borrowing that book i want to decrease the count of avaliablities
      // Check book availability and decrease one copy atomically
      const updatedBook = await Book.findOneAndUpdate(
        {
          _id: bookId,
          availableCopies: { $gt: 0 },
        },
        {
          $inc: { availableCopies: -1 },
        },
        {
          new: true,
          session,
        },
      );

      if (!updatedBook) {
        const error = new Error("No copies of this book are available");
        error.statusCode = 400;
        throw error;
      }

      // Calculate the due date (14 days)
      const borrowedAt = new Date();
      const dueDate = new Date(borrowedAt);
      dueDate.setDate(dueDate.getDate() + 14);

      // Create loan record
      const newLoan = await Loan.create(
        [
          {
            userId,
            bookId,
            borrowedAt,
            dueDate,
            returnedAt: null,
          },
        ],
        { session },
      );

      responseData = {
        loan: newLoan[0],
        book: updatedBook,
      };
    });

    return res.status(201).json({
      success: true,
      message: "Book borrowed successfully!",
      data: responseData,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to borrow book",
    });
  } finally {
    await session.endSession();
  }
};

// 2. Get all loans of a particular member or how many book borrowed
export const getMyLoans = async (req, res) => {
  try {
    // fetch the user who borrow the books
    const { userId } = req.params;

    // Validate member ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid member ID",
      });
    }

    // Check whether member exists
    const user = await User.findById(userId);

    if (!user || user.role !== "member") {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    // Fetch member loans with book details
    const loans = await Loan.find({ userId })
      .populate("bookId", "title author totalCopies availableCopies")
      .sort({ borrowedAt: -1 });

    // Add current loan status
    const currentDate = new Date();

    const formattedLoans = loans.map((loan) => {
      let status = "active";

      if (loan.returnedAt) {
        status = "returned";
      } else if (new Date(loan.dueDate) < currentDate) {
        status = "overdue";
      }

      return {
        ...loan.toObject(),
        status,
      };
    });

    return res.status(200).json({
      success: true,
      count: formattedLoans.length,
      loans: formattedLoans,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch member loans",
      error: error.message,
    });
  }
};
// 3. returned the book that reach into due date
export const returnBook = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { id } = req.params;

    // Validate loan ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid loan ID",
      });
    }

    let returnedLoan;

    // Use a transaction for consistent updates
    await session.withTransaction(async () => {
      // Find the active loan
      const loan = await Loan.findOne({
        _id: id,
        returnedAt: null,
      }).session(session);

      if (!loan) {
        const error = new Error(
          "Active loan not found or book already returned",
        );
        error.statusCode = 404;
        throw error;
      }

      // Find the borrowed book
      const book = await Book.findById(loan.bookId).session(session);

      if (!book) {
        const error = new Error("Book not found");
        error.statusCode = 404;
        throw error;
      }

      // Update the loan return date
      loan.returnedAt = new Date();
      await loan.save({ session });

      // Increase available book copies
      await Book.updateOne(
        { _id: book._id },
        { $inc: { availableCopies: 1 } },
        { session },
      );

      returnedLoan = loan;
    });

    return res.status(200).json({
      success: true,
      message: "Book returned successfully!",
      loan: returnedLoan,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to return book",
    });
  } finally {
    await session.endSession();
  }
};

/*
Librarian -->
• See all active loans on one page: which member has which book, the due date and an overdue marker.
• Mark a loan as returned on behalf of a member.*/
// 1. see all the active loans
export const allActiveLoans = async (req, res) => {
  try {
    // Fetch all loans that have not been returned
    const loans = await Loan.find({
      returnedAt: null,
    })
      .populate("userId", "name role")
      .populate("bookId", "title auther")
      .sort({ dueDate: 1 });
    // Identify overdue loans
    const currentDate = new Date();
    // shown only active loans
    const formattedLoans = loans.map((loan) => {
      const status =
        new Date(loan.dueDate) < currentDate ? "overdue" : "Active";
      // list out all the loans
      return {
        ...loan.toObject(),
        status,
      };
    });
    res.status(201).json({
      success: true,
      count: formattedLoans.length,
      loans: formattedLoans,
      message: "All loans fetched successfully!!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch the loan details",
      error: error.message,
    });
  }
};
