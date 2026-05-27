const { safeLenVal } = require("./safeLenVal");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const purchasePSignFieldOrder = [
  "AMOUNT",
  "CURRENCY",
  "TERMINAL",
  "TRTYPE",
  "TIMESTAMP",
  "NONCE",
  "MERCH_URL",
];

const refundReversalPSignFieldOrder = [
  "AMOUNT",
  "CURRENCY",
  "TERMINAL",
  "TRTYPE",
  "ORDER",
  "RRN",
  "INT_REF",
];

// İmza generasiyası
function signWithPrivateKey(fields, mode = "purchase") {
  let toSign = "";

  if (mode === "reversal" || mode === "refund") {
    // Reversal (24) və Refund (22)
    refundReversalPSignFieldOrder.forEach((f) => {
      toSign += safeLenVal(fields[f]);
    });
  } else {
    // Purchase (TRTYPE=1)
    purchasePSignFieldOrder.forEach((f) => {
      toSign += safeLenVal(fields[f]);
    });
  }

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(toSign);

  const privateKeyPath = path.resolve("./cert/az_private_key.pem");
  const privateKey = fs.readFileSync(privateKeyPath, "utf-8");
  return signer.sign(privateKey).toString("hex");
}

module.exports = { signWithPrivateKey, purchasePSignFieldOrder };
