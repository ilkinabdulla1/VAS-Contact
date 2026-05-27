const mongoose =  require('mongoose')
const Joi = require('joi')

const Banner = new mongoose.Schema({
    row:Number,
    title: String,
    image: [String],
    text:String
})

const validateBanner =(banner) =>{
    const schema = new Joi.object({
        row: Joi.number().required(),
        title:Joi.string().required(),
        text:Joi.string().required(),
        image: Joi.array().required()
    })

    return schema.validate(banner)
}

const validateBannerUpdate =(banner) =>{
    const schema = new Joi.object({
        row: Joi.number(),
        title:Joi.string(),
        text:Joi.string(),
        image: Joi.array()
    })

    return schema.validate(banner)
}

const BannerModel = mongoose.model('Banner' , Banner)

module.exports = {BannerModel,validateBanner,validateBannerUpdate}