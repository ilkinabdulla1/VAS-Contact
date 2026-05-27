const Joi = require("joi");
const mongoose = require("mongoose");

const validateAzericardStart = (body) => {
  const schema = Joi.object({
    amount: Joi.number().positive().required(),
    email: Joi.string().email(),
    name: Joi.string().max(100),
    surname: Joi.string().max(100),
    browserData: Joi.object({
      height: Joi.number().integer().required(),
      width: Joi.number().integer().required(),
      timezone: Joi.number().required(),
    }).required(),
    mobilePhone: Joi.object({
      cc: Joi.string().pattern(/^\d+$/).required(),
      subscriber: Joi.string().pattern(/^\d+$/).required(),
    }).required(),
  });

  return schema.validate(body);
};

const validateAzericardCallback = (body) => {
  const callbackSchema = Joi.object({
    TERMINAL: Joi.string().required(),
    TRTYPE: Joi.string().required(),
    ORDER: Joi.string().min(6).max(32).required(),
    AMOUNT: Joi.string().required(),
    CURRENCY: Joi.string().length(3).required(),
    ACTION: Joi.string().length(1).required(),
    RC: Joi.string().length(2).required(),
    APPROVAL: Joi.string().max(6).optional().allow(""),
    RRN: Joi.string().max(12).optional(),
    INT_REF: Joi.string().max(128).optional().allow(""),
    TIMESTAMP: Joi.string().length(14).required(),
    NONCE: Joi.string().max(64).optional().allow(""),
    P_SIGN: Joi.string().required(),
  });

  return callbackSchema.validate(body);
};

const AzericardCallbackSchema = new mongoose.Schema(
  {
    data: { type: Object, required: true },
  },
  { timestamps: true },
);

const AzericardCallback = mongoose.model(
  "AzericardCallback",
  AzericardCallbackSchema,
);

module.exports = {
  validateAzericardStart,
  validateAzericardCallback,
  AzericardCallback,
};
