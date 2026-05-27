const {
  UserModel,
  validateUser,
  validateUserUpdate,
} = require("../model/user");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const bcrypt = require("bcryptjs");
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const jwt = require("jsonwebtoken");

const login = catchAsync(async (req, res, next) => {
  const { error } = validateUser(req.body);

  if (error) {
    res.status(400).send(error.details[0].message);
  }

  const { email, password } = req.body;

  try {
    const user = await UserModel.findOne({ email });
    if (!user) {
      return next(new AppError("User not found", 404));
    }
    const isPassEquals = await bcrypt.compare(password, user.password);

    if (!isPassEquals) {
      return next(new AppError("Password incorrect", 401));
    }
    const payload = {
      userId: user._id,
      role: user.role,
    };

    const firstToken = jwt.sign(payload, "secret_vascontact", {
      expiresIn: "1d",
    });
    res.json(firstToken);
  } catch (error) {
    console.log(error);
  }
});

const register = catchAsync(async (req, res, next) => {
  const { email } = req.body;
  const { error } = validateUser(req.body);

  if (error) {
    res.status(400).send(error.details[0].message);
  }

  try {
    const candidate = await UserModel.findOne({ email: req.body.email });
    if (candidate) {
      return next(
        new AppError("There is already a registered user with this email"),
        400
      );
    }

    // const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const user = await UserModel.create({
      ...req.body,
      // password: hashedPassword,
    });

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "qarayev90anar90@gmail.com",
        pass: "bixohmjkhggsqtgb",
      },
    });

    var mailOptions = {
      from: "qarayev90anar90@gmail.com",
      to: email,
      subject: "Welcome to VASCONTACT!",
      text: `${req.body.name},

Welcome to VASCONTACT!

We are delighted to have you on board. Thank you for registering with us. As a valued member, you now have access to our range of services designed to meet your needs.

To get started, please follow the link below to log in to your account:
<a>https://vascontact.com/login</a>

Explore our services and take full advantage of what we offer by visiting the following link:
<a>https://vascontact.com/buyservice</a>

If you have any questions or need assistance, please do not hesitate to reach out to our support team at support@vascontact.com or call us at +994707880058.

We look forward to serving you.

Best regards,

The VASCONTACT Team

N. Narimanov street, AZ5800 Şuşa city, Azerbaijan
www.vascontact.com

`,
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        return res.send({ Status: "Success" });
      }
    });

    res.status(201).json({
      status: "success",
      user,
    });
  } catch (error) {
    console.log(error);
  }
});

const forgotPassword = catchAsync(async (req, res, next) => {
  const {email}  = req.body;
  const user = await UserModel.findOne({ email: email });

  if (!user) {
    return next(new AppError("There is no user with this email address", 440));
  }

  // Get reset token
  const resetToken = user.getResetPasswordToken();


  await user.save({ validateBeforeSave: false });

  const resetUrl = `https://vascontact.com/resetpassword/${resetToken}`;

  const message = `You are receiving this email because you (or someone else) has requested the reset of a password. Please make a PUT request to: \n\n ${resetUrl}`;


  
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: "qarayev90anar90@gmail.com",
      pass: "bixohmjkhggsqtgb",
    },
  });
  const mailOptions = {
    from: "qarayev90anar90@gmail.com",
    to: email,
    subject: "Your password reset token (valid for 10 min)",
    text: message,
  };



  try {
   await transporter.sendMail(mailOptions);
   res.status(200).json({ success: true, data: 'Email sent' });
  } catch (err) {
    console.log(err);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save({ validateBeforeSave: false });

    return next(new ErrorResponse('Email could not be sent', 500));
  }

});

const resetPassword = catchAsync(async (req, res, next) => {
   // Get hashed token
   const resetPasswordToken = crypto
   .createHash('sha256')
   .update(req.params.resetToken)
   .digest('hex');

 const user = await UserModel.findOne({
   resetPasswordToken,
   resetPasswordExpire: { $gt: Date.now() },
 });

 if (!user) {
   return next(new AppError('Invalid token', 400));
 }

 // Set new password
 user.password = req.body.password;
 user.resetPasswordToken = undefined;
 user.resetPasswordExpire = undefined;
 await user.save();

 sendTokenResponse(user, 200, res);
});

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token
  const token = user.getSignedJwtToken();

  const options = {
    expires: new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000,
    ),
    httpOnly: true,
  };

  if ("development" === 'production') {
    options.secure = true;
  }

  res.status(statusCode).cookie('token', token, options).json({
    success: true,
    token,
  });
};

module.exports = {
  login,
  register,
  forgotPassword,
  resetPassword,
};
