const {
  OrderModel,
  validateOrder,
  validateOrderUpdate,
} = require("../model/order");
const { UserModel } = require("../model/user");
const { ServiceForSellingModel } = require("../model/serviceForSelling");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");



exports.getAllOrders = catchAsync(async (req, res, next) => {
  const order = await OrderModel.find().select("-__v");
  res.status(200).json({
    status: "success",
    results: order.length,
    order,
  });
});

exports.getOrder = catchAsync(async (req, res, next) => {
  const order = await OrderModel.findById(req.params.id)
    .select("-__v")
    .populate("user", "id name");

  if (!order) {
    return next(new AppError("No order found with that ID!", 404));
  }

  res.status(200).json({
    status: "success",
    order,
  });
});




exports.createOrder = catchAsync(async (req, res) => {
  const { error } = validateOrder(req.body);

  if (error) {
    res.status(400).send(error.details[0].message);
    return;
  }
  const amount = (req.body.amount);
  const description = req.body.desc;
  const preAuth = req.body.preAuth;



  const updateObject = {
    ...req.body,
    amount: amount,
    desc: description,
    preAuth: preAuth
  }



  const newOrder = await OrderModel.create(updateObject);

  const userIds = req.body.user || [];
  const serviceForSellingIds = req.body.serviceForSelling || [];

  await UserModel.updateMany(
    { _id: userIds },
    { $push: { order: newOrder._id } }
  );

  await ServiceForSellingModel.updateMany(
    { _id: serviceForSellingIds },
    { $push: { order: newOrder._id } }
  );

  res.status(201).json({
    status: "success",
    order: newOrder,
  });


});

exports.updateOrder = catchAsync(async (req, res, next) => {
  const { error } = validateOrderUpdate(req.body);

  if (error) {
    res.status(400).send(error.details[0].message);
    return;
  }

  const order = await OrderModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!order) {
    return next(new AppError("No order found with that ID", 404));
  }

  res.status(200).json({
    status: "success",
    order,
  });
});

exports.deleteOrder = catchAsync(async (req, res, next) => {
  const order = await OrderModel.findByIdAndDelete(req.params.id);

  if (!order) {
    return next(new AppError("No order Found With That Id ", 404));
  }

  await UserModel.updateMany(
    { _id: order.user },
    { $pull: { order: order._id } }
  );

  await ServiceForSellingModel.updateMany(
    { _id: order.serviceForSelling },
    { $pull: { order: order._id } }
  );

  res.status(204).json({
    status: "success",
    data: null,
  });
});


exports.successOrder = catchAsync(async (req, res) => {
  res.redirect(301, 'https://vascontact.com/home?status=success');
})