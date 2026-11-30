import { getAllBooks, searchBooks , getSingleBook} from "../controllers/bookControllers.js";
import express from "express";
const router = express.Router();
router.get("/",getAllBooks);
router.get('/search',searchBooks);
router.get('/:id',getSingleBook);
export default router