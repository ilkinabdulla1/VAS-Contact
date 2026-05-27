const {
  AboutModel,
  validateAbout,
  validateAboutUpdate,
} = require("../model/about");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const deleteUploads = require("../utils/deleteUploads");
const { resizeImage } = require("../utils/imageProsessing");
const url = require("url");

exports.getAllAbout = catchAsync(async (req, res, next) => {
  const about = await AboutModel.find().select("-__v");

  res.status(200).json({
    status: "success",
    result: about.length,
    about,
  });
});

exports.getAbout = catchAsync(async (req, res, next) => {
  const about = await AboutModel.findById(req.params.id).select("-__v");

  if (!about) {
    return next(new AppError("No such about found with that Id!", 404));
  }

  res.status(200).json({
    status: "success",
    data: about,
  });
});

exports.createAbout = catchAsync(async (req, res, next) => {
    (async () => await resizeImage(req))();
    const { error } = validateAbout(req.body);
  
    const image = req.body.image || [];
  
    if (error) {
      image.map((img) => {
        const imageUrlPathname = url.parse(img).pathname;
        setTimeout(() => {
          deleteUploads(imageUrlPathname);
        }, 5000);
      });
      res.status(400).send(error.details[0].message);
      return;
    }
  
    const newAbout = await AboutModel.create(req.body);
  
    res.status(200).json({
      status: "success",
      about: newAbout,
    });
  });


  exports.updateAbout = catchAsync(async(req,res,next)=> {
    (async () => await resizeImage(req))();
  
    const {error} = validateAboutUpdate(req.body);
  
    if(error){
        const image = req.body.image;
        image.map((img) => {
            const imageUrlPathname = url.parse(img).pathname;
            setTimeout(() => {
                deleteUploads(imageUrlPathname);
            },5000)
        })
        res.status(400).send(error.details[0].message);
        return
    }
  
    const about = await AboutModel.findById({_id: req.params.id})
  
    if(!about) {
        return next(new AppError("No about found with that ID", 400))
    }
  
    const oldImage = about?.image[0] || []
  
    if(Array.isArray(req.body.image)) {
        const imageUrlPathname = url.parse(oldImage).pathname;
        deleteUploads(imageUrlPathname)
    }
    
  
    const newAbout = await AboutModel.findByIdAndUpdate(req.params.id, req.body,{
        new: true,
        runValidators:true,
    })
  
    res.status(200).json({
        status:"success",
        newAbout
    })
  })

  exports.deleteAbout = catchAsync(async (req, res, next) => {
    const about = await AboutModel.findByIdAndDelete(req.params.id);
  
    if (!about) {
      return next(new AppError("No about found with that id", 400));
    }
  
    const image = about.image[0];
  
    const imageUrlPathname = url.parse(image).pathname;
    deleteUploads(imageUrlPathname);
  
    res.status(204).json({
      status: "success",
      data: null,
    });
  });