const express = require("express");
const router = express.Router();
const { getBooks, createBook, updateBook, deleteBook } = require("../controllers/books.controller");

router.get("/", getBooks);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

module.exports = router;