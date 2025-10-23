const User = require("./../models/userModel");
const AppError = require("./../utils/appError");
const catchAsync = require("./catchasync");
const Factory = require("./handleFactory");

exports.getAllUsers = Factory.getAll(User);
exports.getUser = Factory.getOne(User);

exports.createUser = async (req, res, next) => {
  console.log("1111");
  const { email, password, passwordConfirm } = req.body;

  if (!email || !password || !passwordConfirm) {
    return next(new AppError("Please provide email and password"));
  }

  const newUser = await User.create({
    email,
    password,
    passwordConfirm,
  });
  res.status(201).json({
    status: "success",
    data: {
      user: newUser,
    },
  });
};

exports.updateUser = Factory.updateOne(User);
exports.deleteUser = Factory.deleteOne(User);

exports.getStudentDetails = catchAsync(async (req, res, next) => {
  const { rollNo } = req.body;

  if (!rollNo) {
    return res.status(400).json({
      status: "fail",
      message: "There is no student with this rollNo",
    });
  }

  const detail = await User.findOne({ rollNo: rollNo });

  if (!detail) {
    return res.status(400).json({
      status: "fail",
      message: "Roll No is not found",
    });
  }

  res.status(200).json({
    status: "success",
    user: detail,
  });
});


