const express = require("express");
const bookcopyController = require("./../Controllers/bookCopyController");
// const { protect, restrictTo } = require("./../Controllers/authController");

const copyRouter = express.Router();

copyRouter.get("/book/:bookId", bookcopyController.getCopiesByBookId);
copyRouter.post("/assign", bookcopyController.assignBook);
copyRouter.post("/bookdetails", bookcopyController.getbookdetailsbycopycode);

// copyRouter.use(protect);

copyRouter
  .route("/")
  .get(bookcopyController.getAllCopy)
  .post(bookcopyController.createbookcopy);

copyRouter
  .route("/:id")
  .get(bookcopyController.getbookCopy)
  .patch(bookcopyController.updatecopy)
  .delete(bookcopyController.deletecopy);

module.exports = copyRouter;
