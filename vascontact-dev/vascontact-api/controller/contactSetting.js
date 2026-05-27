const {
    ContactSettingModel,
    validateContactSetting,
    validateContactSettingUpdate,
  } = require("../model/contactSetting");
  const AppError = require("../utils/appError");
  const catchAsync = require("../utils/catchAsync");
  
  
  exports.getAllContactSetting = catchAsync(async(req,res,next)=>{
    const contactSetting = await ContactSettingModel.find().select("-__v");
  
    
    res.status(200).json({
      status:'success',
      results:contactSetting.length,
      contactSetting
    })
  })
  
  exports.getContactSetting = catchAsync(async(req,res,next)=>{
    const contactSetting = await ContactSettingModel.findById(req.params.id).select('-__v');
  
    if(!contactSetting){
      return next(new AppError('No such contact settings found with that Id',400));
      
    }
  
    res.status(200).json({
      status:'success',
      contactSetting
    })
  }) 
  
  exports.createContactSetting = catchAsync(async(req,res,next)=>{
    const {error} = validateContactSetting(req.body);
  
    if(error){
      res.status(400).send(error.details[0].message)
      return
    }
    const newContactSetting = await ContactSettingModel.create(req.body)
  
    res.status(200).json({
      status:'success',
      newContactSetting
    })
  })
  
  exports.updateContactSetting = catchAsync(async(req,res,next)=>{
    const {error}= validateContactSettingUpdate(req.body);
  
    if(error){
      res.status(400).send(error.details[0].message)
      return
    }
  
    const contactSetting = await ContactSettingModel.findByIdAndUpdate(
      req.params.id,
      req.body,{
        new:true,
        runValidators:true
      }
    )
  
    if(!contactSetting){
      return next(new AppError('No such contact settings found with that id',400))
    }
  
    res.status(200).json({
      status:'success',
      contactSetting
    })
  })
  
  exports.deleteContactSetting = catchAsync(async(req,res,next) =>{
    const contactSetting = await ContactSettingModel.findByIdAndDelete(req.params.id);
  
    if(!contactSetting){
      return next(new AppError("No such contact setting found",400));
    }
  
    res.status(204).json({
      status:"success",
      data:null
    })
  })