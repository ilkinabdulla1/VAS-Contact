const mongoose = require('mongoose')
const Joi = require('joi')

const Count = new mongoose.Schema({
    row: Number,
    title: String,
    count: Number
})


const validateCount = (count)=>{
    const schema = new Joi.object({
        row: Joi.number().required(),
        title: Joi.string().required(),
        count: Joi.number().required()
    })

    return schema.validate(count)
}

const validateCountUpdate = (count)=>{
    const schema = new Joi.object({
        row: Joi.number(),
        title: Joi.string(),
        count: Joi.number()
    })

    return schema.validate(count)
}

const CountModel = mongoose.model('Count', Count)

module.exports = {CountModel,validateCount,validateCountUpdate}