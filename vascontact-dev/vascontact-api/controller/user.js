const {
  UserModel,
  validateUser,
  validateUserUpdate,
} = require("../model/user");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const bcrypt = require("bcryptjs");

exports.getAllUsers = catchAsync(async (req, res, next) => {
  const users = await UserModel.find().select("-__v");

  res.status(200).json({
    status: "success",
    results: users.length,
    users,
  });
});

exports.getUser = catchAsync(async (req, res, next) => {
  const user = await UserModel.findById(req.params.id);

  if (!user) {
    return next(new AppError("No such user found with that ID!", 404));
  }

  res.status(200).json({
    status: "success",
    user,
  });
});

exports.createUser = catchAsync(async (req, res, next) => {
  const { error } = validateUser(req.body);

  if (error) {
    res.status(400).send(error.details[0].message);
    return;
  }

  const candidate = await UserModel.findOne({ email: req.body.email });
  if (candidate) {
    return next(
      new AppError("There is already a registered user with this email", 400)
    );
  }

  const hashedPassword = await bcrypt.hash(req.body.password, 10);

  const user = await UserModel.create({
    ...req.body,
    password: hashedPassword,
  });

  res.status(201).json({
    status: "success",
    user,
  });
});

exports.updateUser = catchAsync(async (req, res, next) => {
    const { error } = validateUserUpdate(req.body);

    if (error) {
        res.status(400).send(error.details[0].message);
        return;
    }
    const user = await UserModel.findById({ _id: req.params.id });

    if (!user) {
        return next(new AppError("No such user found with that id", 404));
    }

    const hashedPassword = await bcrypt.hash(req.body.password,10)

    const updateObject = {
        ...req.body,
        password : hashedPassword
    }

    const userUpdate = await UserModel.findByIdAndUpdate(req.params.id, updateObject ,{
        new: true,
        runValidators: true,
    });
  
    res.status(200).json({
        status: "success",
        userUpdate
    });
});

exports.deleteUser = catchAsync(async (req, res, next) => {
  const user = await UserModel.findByIdAndDelete(req.params.id);

  if (!user) {
    return next(new AppError("No such user found With That id ", 404));
  }

  res.status(204).json({
    status: "success",
    data: user,
  });
});
