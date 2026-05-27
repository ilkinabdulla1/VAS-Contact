const {
  ServiceModel,
  validateService,
  validateServiceUpdate,
} = require("../model/service");
const AppError = require("../utils/appError");
const catchAsync = require("../utils/catchAsync");
const deleteUploads = require("../utils/deleteUploads");
const { resizeImage } = require("../utils/imageProsessing");
const url = require("url");

exports.getAllService = catchAsync(async (req, res, next) => {
  const service = await ServiceModel.find().select("-__v");

  res.status(200).json({
    status: "success",
    result: service.length,
    data: service,
  });
});

exports.getService = catchAsync(async (req, res, next) => {
  const service = await ServiceModel.findById(req.params.id).select("-__v");

  if (!service) {
    return next(new AppError("No such service found with that Id!", 404));
  }

  res.status(200).json({
    status: "success",
    data: service,
  });
});

exports.createService = catchAsync(async (req, res, next) => {
  (async () => await resizeImage(req))();
  const { error } = validateService(req.body);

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

  const newService = await ServiceModel.create(req.body);

  res.status(200).json({
    status: "success",
    service: newService,
  });
});

exports.updateService = catchAsync(async (req, res, next) => {
  (async () => await resizeImage(req))();

  const { error } = validateServiceUpdate(req.body);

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

  const service = await ServiceModel.findById({ _id: req.params.id });

  if (!service) {
    return next(new AppError("No service found with that ID", 400));
  }

  const oldImage = service?.image[0] || [];

  if (Array.isArray(req.body.image)) {
    const imageUrlPathname = url.parse(oldImage).pathname;
    deleteUploads(imageUrlPathname);
  }

  const newService = await ServiceModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    status: "success",
    newService,
  });
});



exports.deleteService = catchAsync(async (req, res, next) => {
    const service = await ServiceModel.findByIdAndDelete(req.params.id);
  
    if (!service) {
      return next(new AppError("No service found with that id", 400));
    }
  
    const image = service.image[0];
  
    const imageUrlPathname = url.parse(image).pathname;
    deleteUploads(imageUrlPathname);
  
    res.status(204).json({
      status: "success",
      data: null,
    });
  });