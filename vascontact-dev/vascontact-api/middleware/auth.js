const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const jwt = require("jsonwebtoken");

const ApiAuthorization = catchAsync(async (req, res, next) => {
  try {
    const adminToken = "4f86cb3c2e1e295dc4964d817ce89505";
    const incomingToken = req.headers["vascontact-api-auth"];

    console.log("REQUEST COMING IN", req.url);

    if (
      req.url === "/payment/start" ||
      req.url === "/payment/callback" ||
      req.url === "/payment/refund" ||
      req.url === "/payment/reverse" ||
      req.url === "/reverse-demo"
    ) {
      return next();
    }

    if (!Object.keys(req.headers).includes("vascontact-api-auth")) {
      return next(
        new AppError("No access, correct header was not included", 400),
      );
    }

    if (!incomingToken) {
      return next(new AppError("No access, wrong token", 401));
    }

    if (incomingToken !== adminToken) {
      return next(new AppError("No access, wrong token", 401));
    }

    next();
    // console.log(adminToken);
  } catch (error) {
    console.log(error);
  }
});

const DashboardAuthorization = catchAsync(async (req, res, next) => {
  try {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader) {
      return next(new AppError("Unauthorized", 401));
    }

    const bearer = authorizationHeader.split(" ")[0];
    const token = authorizationHeader.split(" ")[1];

    if (!token || bearer !== "Bearer") {
      return next(new AppError("Unauthorized", 401));
    }

    const userData = validateToken(token);

    if (!userData) {
      return next(new AppError("Invalid token", 498));
    }
    if (userData.role !== "admin") {
      return next(new AppError("No access, admin role needed", 401));
    }
    req.user = userData;
    next();
  } catch (error) {
    console.log(error);
  }
});

const validateToken = (token) => {
  try {
    const data = jwt.verify(token, "secret_vascontact");
    return data;
  } catch (err) {
    console.log(err);
    return null;
  }
};

module.exports = { ApiAuthorization, DashboardAuthorization };
