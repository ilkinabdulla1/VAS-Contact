const mongoose = require('mongoose');
const Joi = require('joi')

const MainSetting  = new mongoose.Schema({
    logoPhoto: [String],
    title: String,
    seoKeywords: String,
    description: String,
    author: String,
  });
  
  const validateMainSetting  = (mainSettings) => {
    const schema = new Joi.object({
      logoPhoto: Joi.array().required(),
      title: Joi.string().required(),
      seoKeywords: Joi.string().required(),
      description: Joi.string().required(),
      author: Joi.string().required(),
    });
    return schema.validate(mainSettings);
  };
  
  const validateMainSettingUpdate   = (mainSettings) => {
    const schema = new Joi.object({
      logoPhoto: Joi.array(),
      title: Joi.string(),
      seoKeywords: Joi.string(),
      description: Joi.string(),
      author: Joi.string(),
    });
    return schema.validate(mainSettings);
  };
  
  const MainSettingModel = mongoose.model('MainSetting', MainSetting)

  module.exports = { MainSettingModel, validateMainSetting, validateMainSettingUpdate }