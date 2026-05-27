const mongoose = require("mongoose");
const Joi = require("joi");
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const User = mongoose.Schema({
  name: String,
  surname:String,
  phoneNumber: String,
  email: String,
  password: String,
  nationality:String,
  destinationCountry:String,
  residingCountry:String,
  purposeVisit:String,
  startDate:String,
  endDate:String,
  customerCode: { type: String, unique: true }, // Unique customer code
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  role: {
    type: String,
    default: "user",
  },
  order: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
  }],
});

const validateUser = (user) => {
  const schema = new Joi.object({
    name: Joi.string(),
    surname: Joi.string(),
    email: Joi.string().required(),
    phoneNumber: Joi.string().min(10).max(20),
    password: Joi.string().required(),
    nationality:Joi.string(),
    destinationCountry:Joi.string(),
    residingCountry:Joi.string(),
    purposeVisit:Joi.string(),
    startDate:Joi.string(),
    endDate:Joi.string(),
    uniCode:Joi.number(),
    resetPasswordToken:Joi.string(),
    resetPasswordExpire:Joi.date(),
  });
  return schema.validate(user);
};

const validateUserUpdate = (user) => {
  const schema = new Joi.object({
    name: Joi.string(),
    surname: Joi.string(),
    email: Joi.string(),
    phoneNumber: Joi.string().min(10).max(20),
    password: Joi.string(),
    nationality:Joi.string(),
    destinationCountry:Joi.string(),
    residingCountry:Joi.string(),
    purposeVisit:Joi.string(),
    startDate:Joi.string(),
    endDate:Joi.string(),
    uniCode:Joi.number(),
    role: Joi.string().min(3).max(20),
    resetPasswordToken:Joi.string(),
    resetPasswordExpire:Joi.date(),
  });
  return schema.validate(user);
};


// Encrypt password using bcrypt
User.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});



// Pre-save hook to generate a unique customer code
User.pre('save', async function(next) {
  try {
    // Check if customer code already exists
    if (!this.customerCode) {
      // Generate a unique customer code
      this.customerCode = await generateUniqueCustomerCode();
    }
    next();
  } catch (error) {
    next(error);
  }
});



// Function to generate a unique customer code
async function generateUniqueCustomerCode() {
  // Generate a unique code logic (you can use any logic here)
  // Example: Use a random number with some pattern
  let customerCode;
  do {
    customerCode = generateRandomCustomerCode();
  } while (await UserModel.exists({ customerCode })); // Ensure uniqueness by checking against existing codes in the database
  return customerCode;
}

// Function to generate a random customer code with a specified length
function generateRandomCustomerCode() {
  const length = 10; // Specify the desired length of the customer code
  let code = '';
  for (let i = 0; i < length; i++) {
    code += Math.floor(Math.random() * 10); // Append a random digit (0-9)
  }
  return code;
}

// Sign JWT and return
User.methods.getSignedJwtToken = function () {
  return jwt.sign({ id: this._id }, "JWT_EXPIRE", {
    expiresIn: '30d',
  });
};

// Generate and hash password token
User.methods.getResetPasswordToken = function () {
  // Generate token
  const resetToken = crypto.randomBytes(20).toString('hex');

  // Hash token and set to resetPasswordToken field
  this.resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');

  // Set expire
  this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

const UserModel = mongoose.model("User", User);

module.exports = { UserModel, validateUser, validateUserUpdate };