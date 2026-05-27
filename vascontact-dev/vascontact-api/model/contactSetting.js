const mongoose = require("mongoose");
const Joi = require("joi");

const ContactSetting = new mongoose.Schema({
  address: String,
  phone: String,
  email: String,
  facebook: String,
  instagram: String,
  linkedin: String,
});

const validateContactSetting = (contactSetting) => {
  const schema = new Joi.object({
    address: Joi.string().required(),
    phone: Joi.string().required(),
    email: Joi.string().email().required(),
    facebook: Joi.string().required(),
    instagram: Joi.string().required(),
    linkedin: Joi.string().required(),
  });
  return schema.validate(contactSetting);
};

const validateContactSettingUpdate = (contactSetting) => {
  const schema = new Joi.object({
    address: Joi.string(),
    phone: Joi.string(),
    email: Joi.string().email(),
    facebook: Joi.string(),
    instagram: Joi.string(),
    linkedin: Joi.string(),
  });
  return schema.validate(contactSetting)
};


const ContactSettingModel = mongoose.model('ContactSetting', ContactSetting)
module.exports = { ContactSettingModel, validateContactSetting, validateContactSettingUpdate }