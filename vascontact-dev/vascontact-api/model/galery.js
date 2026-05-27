const mongoose =  require('mongoose')
const Joi = require('joi')

const Galery = new mongoose.Schema({
    row:Number,
    image: [String]
})

const validateGalery =(galery) =>{
    const schema = new Joi.object({
        row: Joi.number().required(),
        image: Joi.array().required()
    })

    return schema.validate(galery)
}

const validateGaleryUpdate =(galery) =>{
    const schema = new Joi.object({
        row: Joi.number(),
        image: Joi.array()
    })

    return schema.validate(galery)
}

const GaleryModel = mongoose.model('Galery' , Galery)

module.exports = {GaleryModel,validateGalery,validateGaleryUpdate}