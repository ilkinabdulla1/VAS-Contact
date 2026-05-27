const { safeLenVal } = require("./safeLenVal");
const { purchasePSignFieldOrder } = require("./signWithPrivateKey");

function verifyPSign(fields) {
  const { P_SIGN, ...rest } = fields;

  let toSign = "";
  purchasePSignFieldOrder.forEach((f) => {
    toSign += safeLenVal(rest[f]);
  });

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(toSign);

  const bankPublicKeyPath = path.resolve("./cert/az_public_key.pem");
  const bankPublicKey = fs.readFileSync(bankPublicKeyPath, "utf8");
  return verifier.verify(bankPublicKey, Buffer.from(P_SIGN, "hex"));
}

module.exports = { verifyPSign };
