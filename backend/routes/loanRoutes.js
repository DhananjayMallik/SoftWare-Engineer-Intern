import { borrowBook,getMyLoans ,returnBook} from '../controllers/loanControllers.js';
import express from "express";
const router = express.Router();
router.post('/borrow',borrowBook);
// Get member loans
router.get("/my/:userId", getMyLoans);
router.put("/return/:id", returnBook);
export default router