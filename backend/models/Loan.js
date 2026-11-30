import mongoose from "mongoose";

const loanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },

    borrowedAt: {
      type: Date,
      default: Date.now,
    },

    dueDate: {
      type: Date,
      required: true,
    },

    returnedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

// Index for finding active loans quickly
loanSchema.index({ userId: 1, returnedAt: 1 });
loanSchema.index({ bookId: 1, returnedAt: 1 });

const Loan = mongoose.model("Loan", loanSchema);

export default Loan;

/* For my understanding : for example
userId : which user borrowed the avaliable books
bookId : Identifies which book was borrowed 
borrowedAt : in which date the the book were borrowed
dueDate : what is the deadline of the borrowed book
returnedDate : what is the actual return date*/
