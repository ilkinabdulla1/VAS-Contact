const {
    FaqModel,
    validateFaq,validateFaqUpdate
  } = require("../model/faq");
  const AppError = require("../utils/appError");
  const catchAsync = require("../utils/catchAsync");

    
  exports.getAllFaq = catchAsync(async(req,res,next)=>{
    const faq = await FaqModel.find().select("-__v");
  
    
    res.status(200).json({
      status:'success',
      results:faq.length,
      faq
    })
  })

  exports.getFaq = catchAsync(async(req,res,next)=>{
    const faq = await FaqModel.findById(req.params.id).select('-__v');
  
    if(!faq){
      return next(new AppError('No such contact settings found with that Id',400));
      
    }
  
    res.status(200).json({
      status:'success',
      faq
    })
  }) 

  exports.createFaq = catchAsync(async(req,res,next)=>{
    const {error} = validateFaq(req.body);
  
    if(error){
      res.status(400).send(error.details[0].message)
      return
    }
    const newfaq = await FaqModel.create(req.body)
  
    res.status(200).json({
      status:'success',
      newfaq
    })
  })

  exports.updateFaq = catchAsync(async(req,res,next)=>{
    const {error}= validateFaqUpdate(req.body);
  
    if(error){
      res.status(400).send(error.details[0].message)
      return
    }
  
    const faq = await FaqModel.findByIdAndUpdate(
      req.params.id,
      req.body,{
        new:true,
        runValidators:true
      }
    )
  
    if(!faq){
      return next(new AppError('No such faq found with that id',400))
    }
  
    res.status(200).json({
      status:'success',
      faq
    })
  })
  

  exports.deleteFaq = catchAsync(async(req,res,next) =>{
    const faq = await FaqModel.findByIdAndDelete(req.params.id);
  
    if(!faq){
      return next(new AppError("No such faq setting found",400));
    }
  
    res.status(204).json({
      status:"success",
      data:null
    })
  })