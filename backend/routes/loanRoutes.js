import { borrowBook,getMyLoans ,returnBook, allActiveLoans} from '../controllers/loanControllers.js';
import express from "express";
const router = express.Router();
// member API
router.post('/borrow',borrowBook);
// Get member loans
router.get("/my/:userId", getMyLoans);
router.put("/return/:id", returnBook);
// Librarian API
router.get("/",allActiveLoans);
export default router