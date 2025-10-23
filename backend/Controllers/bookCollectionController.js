const BookCollection = require("./../models/BookCollection");
const BookCopies = require("./../models/BookCopies");
const catchAsync = require("./catchasync");
const AppError = require("./../utils/appError");
const Book = require("../models/BooksModel");
const { collection } = require("../models/userModel");
const { path } = require("../script");

exports.getbookcollection = catchAsync(async (req, res, next) => {
  const bookCollection = await BookCollection.findById(req.params.id)
    .populate({
      path: "copyId",
      select: "bookId status copycode",
      populate: { path: "bookId", select: "title author isbn category" },
    })
    .populate({
      path: "studentId",
      select: "firstname lastname rollNo email",
    })
    .populate({
      path: "librarianId",
      select: "firstname lastname role",
    });
  if (!bookCollection) {
    return next(new AppError("No book find with the id", 404));
  }
  res.status(200).json({
    status: "success",
    data: {
      collection: [bookCollection],
    },
  });
});

exports.getAllBookCollection = catchAsync(async (req, res, next) => {
  const query = {};

  if (req.user && req.user.role === "student") {
    query.studentId = req.user._id;
  }

  const bookCollection = await BookCollection.find(query)
    .populate({
      path: "copyId",
      select: "bookId status copycode",
      populate: { path: "bookId", select: "title author" },
    })
    .populate({
      path: "studentId",
      select: "firstname lastname rollNo",
    })
    .populate({
      path: "librarianId",
      select: "firstname lastname role",
    })
    .lean();

  res.status(200).json({
    status: "success",
    result: bookCollection.length,
    data: {
      collection: bookCollection,
    },
  });
});

exports.createCollection = catchAsync(async (req, res, next) => {
  const { copyId, studentId, librarianId, dueDate, returnDate, status } =
    req.body;

  const copy = await BookCopies.findById(copyId);
  if (!copy) {
    return next(new AppError("Copy not found", 403));
  }

  if (copy.status === "issued") {
    return res.status(400).json({
      status: "Fail",
      message: "This copy is already assigned to another student.",
    });
  }

  const newCollection = await BookCollection.create({
    copyId,
    studentId,
    librarianId,
    issueDate: new Date(),
    dueDate,
    returnDate,
    status: "issued",
  });

  copy.status = "issued";
  await copy.save();

  res.status(200).json({
    status: "success",
    data: {
      collection: [newCollection],
    },
  });
});

exports.updateCollecion = catchAsync(async (req, res, next) => {
  const bookCollection = await BookCollection.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  )
    .populate({
      path: "copyId",
      select: "bookId copycode status",
      populate: { path: "bookId", select: "title author isbn category" },
    })
    .populate({
      path: "studentId",
      select: "firstname lastname rollNo email",
    })
    .populate({
      path: "librarianId",
      select: "firstname lastname role",
    });
  if (!bookCollection) {
    return next(new AppError("No book find with that id", 404));
  }
  res.status(200).json({
    status: "success",
    data: {
      collection: [bookCollection],
    },
  });
});

exports.deletecollection = catchAsync(async (req, res, next) => {
  const bookCollection = await BookCollection.findByIdAndDelete(req.params.id);
  if (!bookCollection) {
    return next(new AppError("No book find with that id", 404));
  }
  res.status(200).json({
    status: "success",
    data: null,
  });
});

exports.getStudentAssignments = catchAsync(async (req, res, next) => {
  const studentId = req.user.id;

  const assignments = await BookCollection.find({ studentId })
    .populate({
      path: "copyId",
      select: "bookId status copycode",
      populate: { path: "bookId", select: "title author" },
    })
    .populate({ path: "studentId", select: "firstname lastname rollNo email" })
    .populate({ path: "librarianId", select: "firstname lastname role" });

  res.status(200).json({
    status: "success",
    results: assignments.length,
    data: { collection: assignments },
  });
});
exports.getFilteredByAssignments = catchAsync(async (req, res, next) => {
  try {
    const { rollNo, dueDate, status } = req.query;
    let query = {};

    if (status) {
      query.status = { $regex: status, $options: "i" };
    }

    let assignments = await BookCollection.find(query)
      .populate({
        path: "studentId",
        match: rollNo ? { rollNo: rollNo } : {},
      })
      .populate("librarianId")
      .populate({
        path: "copyId",
        populate: { path: "bookId" },
      });

    if (rollNo) {
      assignments = assignments.filter((e) => e.studentId);
    }

    if (dueDate) {
      assignments = assignments.filter((item) => {
        if (!item.issueDate) return false;
        const due = new Date(item.issueDate);
        due.setDate(due.getDate() + 7);
        const dueStr = due.toLocaleDateString("en-GB");
        return dueStr === dueDate;
      });
    }

    res.status(200).json({
      status: "success",
      results: assignments.length,
      data: { collection: assignments },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
});
