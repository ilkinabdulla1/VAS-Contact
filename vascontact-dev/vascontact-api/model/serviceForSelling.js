const mongoose = require("mongoose");
const Joi = require("joi");

const ServiceForSelling = new mongoose.Schema({
  row: Number,
  image: [String],
  title: String,
  price: Number,
  miniDesc: String,
  desc: String,
  order:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
  }],
});

const validateServiceForSelling = (serviceForSelling) => {
  const schema = new Joi.object({
    row: Joi.number().required(),
    image: Joi.array().required(),
    title: Joi.string().required(),
    price: Joi.number().required(),
    miniDesc: Joi.string().required(),
    desc: Joi.string().required(),
  });

  return schema.validate(serviceForSelling);
};

const validateServiceForSellingUpdate = (serviceForSelling) => {
  const schema = new Joi.object({
    row: Joi.number(),
    image: Joi.array(),
    title: Joi.string(),
    price: Joi.number(),
    miniDesc: Joi.string(),
    desc: Joi.string(),
  });

  return schema.validate(serviceForSelling);
};

const ServiceForSellingModel = mongoose.model(
  "ServiceForSelling",
  ServiceForSelling
);

module.exports = {
  ServiceForSellingModel,
  validateServiceForSelling,
  validateServiceForSellingUpdate,
};
