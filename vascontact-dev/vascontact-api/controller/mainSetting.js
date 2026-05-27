const {
  MainSettingModel,
  validateMainSetting,
  validateMainSettingUpdate,
} = require("../model/mainSetting");
  const AppError = require("../utils/appError");
  const catchAsync = require("../utils/catchAsync");
  const deleteUploads = require("../utils/deleteUploads");
  const { resizeImage } = require("../utils/imageProsessing");
  const url = require("url");
  const  slugify = require("../utils/slugify");
  
  exports.getAllMainSettings = catchAsync(async (req, res, next) => {
    const mainSettings = await MainSettingModel.find().select("-__v");
  
    res.status(200).json({
      status: "success",
      result: mainSettings.length,
      data: mainSettings,
    });
  });
  
  exports.getMainSettings = catchAsync(async (req, res, next) => {
    const mainSettings = await MainSettingsModel.findById(req.params.id).select(
      "-__v"
    );
  
    if (!mainSettings) {
      return next(new AppError("No such main settings found with that ID!", 404));
    }
  
    res.status(200).json({
      status: "success",
      data: mainSettings,
    });
  });
  
  exports.createMainSettings = catchAsync(async(req,res,next) => {
    (async () => await resizeImage(req))()
    const{error} = validateMainSetting(req.body);

    const logoPhoto = req.body.logoPhoto || [];

    if(error) {
        logoPhoto.map((img) => {
            const imageUrlPathname = url.parse(img).pathname;
            setTimeout(()=> {
              deleteUploads(imageUrlPathname);
            },5000)
        })
        res.status(400).send(error.details[0].message);
        return
    }

    const updateObject = {
        ...req.body,
        seoKeywords: slugify(req.body.title)
    }

    const newMainSetting = await MainSettingModel.create(updateObject);

    res.status(200).json({
        status:"success",
        mainSetting:newMainSetting
    })
})

  
exports.updateMainSetting = catchAsync(async(req,res,next)=> {
  (async () => await resizeImage(req))();

  const {error} = validateMainSettingUpdate(req.body);

  if(error){
      const logoPhoto = req.body.logoPhoto;
      logoPhoto.map((img) => {
          const imageUrlPathname = url.parse(img).pathname;
          setTimeout(() => {
              deleteUploads(imageUrlPathname);
          },5000)
      })
      res.status(400).send(error.details[0].message);
      return
  }

  const mainSetting = await MainSettingModel.findById({_id: req.params.id})

  if(!mainSetting) {
      return next(new AppError("No main settings found with that ID", 400))
  }

  const oldLogoPhoto = mainSetting?.logoPhoto[0] || []

  if(Array.isArray(req.body.logoPhoto)) {
      const imageUrlPathname = url.parse(oldLogoPhoto).pathname;
      deleteUploads(imageUrlPathname)
  }
  
  const updateObject = {
      ...req.body,
      seoKeywords: slugify(req.body.title)
  }

  const newmainSetting = await MainSettingModel.findByIdAndUpdate(req.params.id, updateObject,{
      new: true,
      runValidators:true,
  })

  res.status(200).json({
      status:"success",
      newmainSetting
  })
})
  
  exports.deleteMainSettings = catchAsync(async (req, res, next) => {
    const mainSettings = await MainSettingModel.findByIdAndDelete(req.params.id);
  
    if (!mainSettings) {
      return next(new AppError("No main settings found with that id", 400));
    }
  
    const logoPhoto = mainSettings.logoPhoto[0];
  
    const imageUrlPathname = url.parse(logoPhoto).pathname;
    deleteUploads(imageUrlPathname);
  
    res.status(204).json({
      status: "success",
      data: null,
    });
  });