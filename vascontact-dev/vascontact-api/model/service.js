const mongoose =  require('mongoose')
const Joi = require('joi')

const Service  = new mongoose.Schema({
    row:Number,
    title: String,
    image: [String],
    text:String
})

const validateService =(service) =>{
    const schema = new Joi.object({
        row: Joi.number().required(),
        title:Joi.string().required(),
        image: Joi.array().required(),
        text: Joi.string().required()
    })

    return schema.validate(service)
}

const validateServiceUpdate =(service) =>{
    const schema = new Joi.object({
        row: Joi.number(),
        title:Joi.string(),
        image: Joi.array(),
        text: Joi.string()
    })

    return schema.validate(service)
}

const ServiceModel = mongoose.model('Service' , Service)

module.exports = {ServiceModel,validateService,validateServiceUpdate}