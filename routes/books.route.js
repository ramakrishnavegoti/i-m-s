const express = require("express");
const bookModel = require("../models/book.model");
const router = express.Router();
const { param } = require("express-validator");
const {
  createBookValidator,
  updateBookValidator,
  handleValidationErrors,
  idValidator,
} = require("../validators/book.validator");

router.get("/get-books", async (req, res) => {
  try {
    const books = await bookModel.find();
    res.status(200).send(books);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.post(
  "/add-book",
  createBookValidator,
  handleValidationErrors,
  async (req, res) => {
    try {
      const newBook = await bookModel.create(req.body);
      res.status(201).json(newBook);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
);

router.get(
  "/get-book/:id",
  [, idValidator, handleValidationErrors],
  async (req, res) => {
    try {
      const book = await bookModel.findById(req.params.id);
      if (!book) {
        return res.status(404).json({ message: req.t("booknotfound") });
      }
      res.status(200).json(book);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
);

router.delete(
  "/delete-book/:id",
  idValidator,
  handleValidationErrors,
  async (req, res) => {
    try {
      const deletedBook = await bookModel.findByIdAndDelete(req.params.id);
      if (!deletedBook) {
        return res.status(404).json({ message: req.t("booknotfound") });
      }
      res.status(200).json({ message: req.t("bookdeletedsuccessfully") });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
);

router.put(
  "/update-book/:id",
  idValidator,
  updateBookValidator,
  handleValidationErrors,
  async (req, res) => {
    try {
      const updatedBook = await bookModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true },
      );
      if (!updatedBook) {
        return res.status(404).json({ message: req.t("booknotfound") });
      }
      res
        .status(200)
        .json({ message: req.t("bookupdatedsuccessfully"), book: updatedBook });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
);

module.exports = router;
