// here we list out the sample user and sample book list
import dotenv from "dotenv";
import mongoose from "mongoose";
import dbConnection from "../config/db.js";
import Book from "../models/Book.js";
import User from "../models/User.js";
dotenv.config();

const seedSampleDataBase = async () => {
  try {
    await dbConnection();
    // Clear existing development data
    await User.deleteMany({});
    await Book.deleteMany({});
    //create a sample user
    await User.insertMany([
      { name: "Dhananjay Mallik", role: "member" },
      { name: "Mohit Nayak", role: "librarian" },
      { name: "Anukul Nayak", role: "member" },
    ]);
    //create a sample book list
    await Book.insertMany([
      {
        title: "The Alchemist",
        author: "Paulo Coelho",
        totalCopies: 5,
        availableCopies: 5,
      },
      {
        title: "Atomic Habits",
        author: "James Clear",
        totalCopies: 4,
        availableCopies: 4,
      },
      {
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        totalCopies: 3,
        availableCopies: 3,
      },
      {
        title: "Ikigai",
        author: "Hector Garcia",
        totalCopies: 2,
        availableCopies: 2,
      },
      {
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        totalCopies: 1,
        availableCopies: 1,
      },
      {
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        totalCopies: 3,
        availableCopies: 3,
      },
      {
        title: "Deep Work",
        author: "Cal Newport",
        totalCopies: 2,
        availableCopies: 2,
      },
      {
        title: "The Power of Now",
        author: "Eckhart Tolle",
        totalCopies: 1,
        availableCopies: 1,
      },
      {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        totalCopies: 4,
        availableCopies: 4,
      },
      {
        title: "The 5 AM Club",
        author: "Robin Sharma",
        totalCopies: 2,
        availableCopies: 2,
      },
    ]);
    console.log("Books and User inserted Successfully!!");
  } catch (error) {
    console.log("failed to add books and user details", error.message);
  }
};
seedSampleDataBase();
