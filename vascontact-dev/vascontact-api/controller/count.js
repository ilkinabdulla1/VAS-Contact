const {
  CountModel,
  validateCount,
  validateCountUpdate,
} = require("../model/count");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");

exports.getAllCount = catchAsync(async(req,res,next)=>{
    const count = await CountModel.find().select('-__v')

    res.status(200).json({
        status: 'success',
        results : count.length,
        count
    })
})

exports.getCount =  catchAsync(async(req,res,next)=>{
    const count = await CountModel.findById(req.params.id).select('-__v')

    if(!count) {
        return next(new AppError('No such count found with that Id',400))
    }

    res.status(200).json({
        status:'success',
        count
    })
})

exports.createCount = catchAsync(async(req,res,next) =>{
    const {error} = validateCount(req.body)

    if(error){
        res.status(400).send(error.details[0].message)
        return
    }

    const newCount = await CountModel.create(req.body)

    res.status(200).json({
        status: 'success',
        newCount
    })
})


exports.updateCount = catchAsync(async(req,res,next)=>{
    const { error } = validateCountUpdate(req.body);

    if(error){
        res.status(400).send(error.details[0].message)
        return
    }

    const count = await CountModel.findByIdAndUpdate(
        req.params.id,req.body,{
            new:true,
            runValidators: true,
        }
    )

    if(!count){
        return next(new AppError("No such count found with that Id",400));
    }

    res.status(200).json({
        status:"Success!",
        count
    })
})

exports.deleteCount = catchAsync(async(req,res,next)=>{
    const count = await CountModel.findByIdAndDelete(req.params.id)

    if(!count){
        return next(new AppError("No such count found with that Id",400));
    }

    res.status(204).json({
        status:"success",
        data:null
      })
})
