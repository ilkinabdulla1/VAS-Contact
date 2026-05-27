const mongoose =  require('mongoose')
const Joi = require('joi')

const Faq  = new mongoose.Schema({
    row:Number,
    title: String,
    text:String
})

const validateFaq =(faq) =>{
    const schema = new Joi.object({
        row: Joi.number().required(),
        title:Joi.string().required(),
        text: Joi.string().required()
    })

    return schema.validate(faq)
}

const validateFaqUpdate =(faq) =>{
    const schema = new Joi.object({
        row: Joi.number(),
        title:Joi.string(),
        text: Joi.string()
    })

    return schema.validate(faq)
}

const FaqModel = mongoose.model('Faq' , Faq)

module.exports = {FaqModel,validateFaq,validateFaqUpdate}