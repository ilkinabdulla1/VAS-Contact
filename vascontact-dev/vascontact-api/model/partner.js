const mongoose =  require('mongoose')
const Joi = require('joi')

const Partner  = new mongoose.Schema({
    row:Number,
    title: String,
    image: [String],
    link:String
})

const validatePartner =(partner) =>{
    const schema = new Joi.object({
        row: Joi.number().required(),
        title:Joi.string().required(),
        image: Joi.array().required(),
        link: Joi.string().required()
    })

    return schema.validate(partner)
}

const validatePartnerUpdate =(partner) =>{
    const schema = new Joi.object({
        row: Joi.number(),
        title:Joi.string(),
        image: Joi.array(),
        link: Joi.string()
    })

    return schema.validate(partner)
}

const PartnerModel = mongoose.model('Partner' , Partner)

module.exports = {PartnerModel,validatePartner,validatePartnerUpdate}