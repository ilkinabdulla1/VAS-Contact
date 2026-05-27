const {
  ServiceForSellingModel,validateServiceForSelling,validateServiceForSellingUpdate
} = require("../model/serviceForSelling");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const deleteUploads = require("../utils/deleteUploads");
const { resizeImage } = require("../utils/imageProsessing");
const url = require("url");

exports.getAllServiceForSelling  = catchAsync(async (req, res, next) => {
  const serviceForSelling  = await ServiceForSellingModel.find().select("-__v");

  res.status(200).json({
    status: "success",
    result: serviceForSelling.length,
    data: serviceForSelling ,
  });
});

exports.getServiceForSelling = catchAsync(async (req, res, next) => {
  const serviceForSelling = await ServiceForSellingModel.findById(req.params.id).select("-__v");

  if (!serviceForSelling) {
    return next(new AppError("No such serviceForSelling found with that Id!", 404));
  }

  res.status(200).json({
    status: "success",
    data: serviceForSelling,
  });
});

exports.createServiceForSelling = catchAsync(async (req, res, next) => {
  (async () => await resizeImage(req))();
  const { error } = validateServiceForSelling(req.body);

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

  const newServiceForSelling = await ServiceForSellingModel.create(req.body);

  res.status(200).json({
    status: "success",
    serviceForSelling: newServiceForSelling,
  });
});

exports.updateServiceForSelling = catchAsync(async (req, res, next) => {
  (async () => await resizeImage(req))();

  const { error } = validateServiceForSellingUpdate(req.body);

  if (error) {
    const image = req.body.image;
    image.map((img) => {
      const imageUrlPathname = url.parse(img).pathname;
      setTimeout(() => {
        deleteUploads(imageUrlPathname);
      }, 5000);
    });
    res.status(400).send(error.details[0].message);
    return;
  }

  const serviceForSelling = await ServiceForSellingModel.findById({ _id: req.params.id });

  if (!serviceForSelling) {
    return next(new AppError("No serviceForSelling found with that ID", 400));
  }

  const oldImage = serviceForSelling?.image[0] || [];

  if (Array.isArray(req.body.image)) {
    const imageUrlPathname = url.parse(oldImage).pathname;
    deleteUploads(imageUrlPathname);
  }

  const newServiceForSelling = await ServiceForSellingModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    status: "success",
    newServiceForSelling,
  });
});



exports.deleteServiceForSelling = catchAsync(async (req, res, next) => {
    const serviceForSelling = await ServiceForSellingModel.findByIdAndDelete(req.params.id);
  
    if (!serviceForSelling) {
      return next(new AppError("No serviceForSelling found with that id", 400));
    }
  
    const image = serviceForSelling.image[0];
  
    const imageUrlPathname = url.parse(image).pathname;
    deleteUploads(imageUrlPathname);
  
    res.status(204).json({
      status: "success",
      data: null,
    });
  });


  exports.responceSelling = catchAsync(async(req,res)=>{
    res.redirect(301, 'https://vascontact.com/home?status=reject');
  })