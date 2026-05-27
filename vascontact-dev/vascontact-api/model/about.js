const mongoose =  require('mongoose')
const Joi = require('joi')

const About  = new mongoose.Schema({
    title: String,
    image: [String],
    text:String
})

const validateAbout =(about) =>{
    const schema = new Joi.object({
        title:Joi.string().required(),
        image: Joi.array().required(),
        text: Joi.string().required()
    })

    return schema.validate(about)
}

const validateAboutUpdate =(about) =>{
    const schema = new Joi.object({
        title:Joi.string(),
        image: Joi.array(),
        text: Joi.string()
    })

    return schema.validate(about)
}

const AboutModel = mongoose.model('About' , About)

module.exports = {AboutModel,validateAbout,validateAboutUpdate}