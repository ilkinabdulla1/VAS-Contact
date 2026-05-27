const mongoose = require("mongoose");
const moment = require("moment");
const Joi = require("joi");

const Order = new mongoose.Schema({
  user: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  serviceForSelling: [
    {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "ServiceForSelling",
    },
  ],
  amount: Number,
  refundAmount: {
    type: Number,
    default: 0,
  },
  desc: String,
  preAuth: {
    type: Boolean,
    required: true,
    default: false,
  },
  name: String,
  surname: String,
  phone: String,
  email: String,
  passposrtNumber: String,
  fin: String,
  country: String,
  city: String,
  address: String,
  zipCode: String,
  paymentStatus: String,
  paymentTxnId: String,
  paymentMeta: Object,
  milestones: {
    paidAt: Date,
    refundedAt: Date,
  },
  orderTime: {
    type: String,
    default: moment().format().split("T").join("_").replace(/:/g, "-"),
  },
  status: {
    type: String,
  },
  serviceDetails: {
    type: Array,
  }
});

const OrderModel = mongoose.model("Order", Order);

const validateOrder = (order) => {
  const schema = new Joi.object({
    user: Joi.array().required(),
    serviceForSelling: Joi.array().required(),
    status: Joi.string().valid("waiting", "completed", "cancel").required(),
    amount: Joi.number().required(),
    desc: Joi.string().required(),
    preAuth: Joi.boolean(),
    name: Joi.string(),
    surname: Joi.string(),
    phone: Joi.string(),
    email: Joi.string().email(),
    passposrtNumber: Joi.string(),
    fin: Joi.string(),
    country: Joi.string(),
    city: Joi.string(),
    address: Joi.string(),
    zipCode: Joi.string(),
    serviceDetails: Joi.array().required(),
    kapitalData: Joi.object(),
  });

  return schema.validate(order);
};

const validateOrderUpdate = (order) => {
  const schema = new Joi.object({
    user: Joi.array(),
    serviceForSelling: Joi.array(),
    status: Joi.string().valid("waiting", "completed", "cancel"),
    amount: Joi.number(),
    desc: Joi.string(),
    preAuth: Joi.boolean(),
    name: Joi.string(),
    surname: Joi.string(),
    phone: Joi.string(),
    email: Joi.string().email(),
    passposrtNumber: Joi.string(),
    fin: Joi.string(),
    country: Joi.string(),
    city: Joi.string(),
    address: Joi.string(),
    zipCode: Joi.string(),
    serviceDetails: Joi.array(),
  });

  return schema.validate(order);
};

const validateOrderRefund = (order) => {
  const schema = new Joi.object({
    orderId: Joi.string().required(),
    refundAmount: Joi.number(),
  });
  return schema.validate(order);
};

module.exports = {
  OrderModel,
  validateOrder,
  validateOrderUpdate,
  validateOrderRefund,
};
