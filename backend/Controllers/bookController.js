const Book = require("./../models/BooksModel");
const catchAsync = require("./catchasync");
const AppError = require("./../utils/appError");

exports.getbook = catchAsync(async (req, res, next) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    return next(new AppError("No book find with the id", 404));
  }
  res.status(200).json({
    status: "success",
    data: {
      book,
    },
  });
});

exports.getAllbook = catchAsync(async (req, res, next) => {
  const books = await Book.find();

  res.status(200).json({
    status: "success",
    result: books.length,
    data: {
      books,
    },
  });
});

exports.createbook = catchAsync(async (req, res, next) => {
  const { title, author, isbn, category } = req.body;
  const newbook = await Book.create({
    title,
    author,
    isbn,
    category,
  });
  res.status(200).json({
    status: "success",
    data: {
      book: newbook,
    },
  });
});

exports.updatebook = catchAsync(async (req, res, next) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!book) {
    return next(new AppError("No book find with that id", 404));
  }
  res.status(200).json({
    status: "success",
    data: {
      data: book,
    },
  });
});

exports.deletebook = catchAsync(async (req, res, next) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) {
    return next(new AppError("No book find with that id", 404));
  }
  res.status(200).json({
    status: "success",
    data: null,
  });
});
