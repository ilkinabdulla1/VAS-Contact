const crypto = require("crypto");

function generateRandomNonce() {
  return crypto.randomBytes(16).toString("hex");
}

module.exports = { generateRandomNonce };
