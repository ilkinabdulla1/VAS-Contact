const express = require("express");
// const crypto = require("crypto");
// const { OrderModel, validateOrderRefund } = require("../../model/order");
const {
  validateAzericardStart,
  AzericardCallback,
  // validateAzericardCallback,
} = require("../../model/azericard");
const {
  generateRandomNonce,
} = require("../../utils/azericard/generateRandomNonce");
const {
  signWithPrivateKey,
} = require("../../utils/azericard/signWithPrivateKey");
// const { verifyPSign } = require("../../utils/azericard/verifyPSign");
// const { default: axios } = require("axios");
// const qs = require("qs");
// const fs = require("fs");
// const path = require("path");

const router = express.Router();

/* --------------------------------------------------------
   Start Payment (TRTYPE=1)
--------------------------------------------------------- */
router.post("/start", async (req, res) => {
  try {
    const browserDataParsed =
      typeof req.body.browserData === "string"
        ? JSON.parse(req.body.browserData)
        : req.body.browserData;

    const mobilePhoneParsed =
      typeof req.body.mobilePhone === "string"
        ? JSON.parse(req.body.mobilePhone)
        : req.body.mobilePhone;

    req.body.browserData = browserDataParsed;
    req.body.mobilePhone = mobilePhoneParsed;

    const { error } = validateAzericardStart(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const amount = req.body.amount;
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }
    const paymentOrderId = Date.now().toString();
    const timestamp = new Date()
      .toISOString()
      .replace(/[-:TZ.]/g, "")
      .slice(0, 14);
    const nonce = generateRandomNonce();

    const { browserData, mobilePhone } = req.body;
    const mInfoObj = {
      browserScreenHeight: browserData.height.toString(),
      browserScreenWidth: browserData.width.toString(),
      browserTZ: browserData.timezone.toString(),
      mobilePhone: mobilePhone, // { cc: "994", subscriber: "5077777777" }
    };

    const M_INFO = Buffer.from(JSON.stringify(mInfoObj)).toString("base64");

    const fields = {
      AMOUNT: amount,
      CURRENCY: "AZN",
      ORDER: paymentOrderId,
      DESC: `Order ${paymentOrderId}`,
      MERCH_NAME: "testmerchname",
      MERCH_URL: "http://localhost:7000",
      MERCH_GMT: "+4",
      TERMINAL: 17205080,
      EMAIL: req.body.email || "test@vascontact.com",
      TRTYPE: "1",
      COUNTRY: "AZ",
      TIMESTAMP: timestamp,
      NONCE: nonce,
      BACKREF: "http://localhost:7000" + "/payment/callback",
      LANG: "en",
      NAME: `${req.body.name || ""} ${req.body.surname || ""}`.trim(),
      M_INFO,
    };

    console.log("🔑 Signing fields for purchase:", fields);
    fields.P_SIGN = signWithPrivateKey(fields, "purchase");

    const orderFieldOrder = [
      "AMOUNT",
      "CURRENCY",
      "TERMINAL",
      "TRTYPE",
      "TIMESTAMP",
      "NONCE",
      "MERCH_URL",
      "ORDER",
      "DESC",
      "MERCH_NAME",
      "EMAIL",
      "COUNTRY",
      "MERCH_GMT",
      "BACKREF",
      "P_SIGN",
    ];

    const url = "https://testmpi.3dsecure.az/cgi-bin/cgi_link";

    res.render("redirectToGateway", {
      url,
      fields,
      orderFieldOrder,
    });
  } catch (error) {
    console.error("Start payment error:", error);
    res
      .status(500)
      .json({ error: "Internal server error", details: error.message });
  }
});

/* --------------------------------------------------------
   Callback (bank response)
--------------------------------------------------------- */
router.post("/callback", async (req, res) => {
  const data = req.body;
  await AzericardCallback.create({ data });
  // const callbacksDir = path.join(__dirname, "callbacks");
  // fs.mkdirSync(callbacksDir, { recursive: true });
  // const filename = `callback_${Date.now()}.json`;
  // const filepath = path.join(callbacksDir, filename);
  // fs.writeFileSync(filepath, JSON.stringify(data, null, 2), "utf8");
  res.sendStatus(200);
});

/* --------------------------------------------------------
   Reversal (TRTYPE=24)
--------------------------------------------------------- */
// router.post("/reverse", async (req, res) => {
//   console.log("req body", req.body);
//   try {
//     const { amount, RRN, INT_REF, CURRENCY, ORDER } = req.body;
//
//     const timestamp = new Date()
//       .toISOString()
//       .replace(/[-:TZ.]/g, "")
//       .slice(0, 14);
//     const nonce = crypto.randomBytes(16).toString("hex");
//
//     const fields = {
//       AMOUNT: amount,
//       CURRENCY: CURRENCY || "AZN",
//       TERMINAL: process.env.AZ_TERMINAL,
//       TRTYPE: "24",
//       ORDER,
//       RRN: RRN,
//       INT_REF: INT_REF,
//       TIMESTAMP: timestamp,
//       NONCE: nonce,
//     };
//
//     fields.P_SIGN = signWithPrivateKey(fields, "reversal");
//
//     console.log("🔄 Azericard reversal fields:", fields);
//
//     /// === debug ===
//
//     const params = new URLSearchParams();
//     [
//       "AMOUNT",
//       "CURRENCY",
//       "ORDER",
//       "RRN",
//       "INT_REF",
//       "TERMINAL",
//       "TRTYPE",
//       "TIMESTAMP",
//       "NONCE",
//       "P_SIGN",
//       "BACKREF",
//     ].forEach((key) => params.append(key, fields[key]));
//
//     console.log("📤 Posting to gateway:", process.env.AZ_PROD_URL);
//     console.log("📦 Payload:", params.toString());
//
//     const gatewayRes = await axios.post(
//       process.env.AZ_PROD_URL,
//       params.toString(),
//       {
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//         maxRedirects: 0,
//         validateStatus: null,
//       },
//     );
//
//     console.log("📥 Gateway status:", gatewayRes.status);
//     console.log("📥 Gateway headers:", gatewayRes.headers);
//     console.log("📥 Gateway response:", gatewayRes.data);
//
//     return res.json({
//       debug: true,
//       gatewayStatus: gatewayRes.status,
//       gatewayResponse: gatewayRes.data,
//       fieldsSent: fields,
//     });
//     res.render("redirectToGateway", {
//       url: process.env.AZ_PROD_URL,
//       fields,
//       orderFieldOrder: [
//         "AMOUNT",
//         "CURRENCY",
//         "TERMINAL",
//         "TRTYPE",
//         "ORDER",
//         "RRN",
//         "INT_REF",
//         "TIMESTAMP",
//         "NONCE",
//         "P_SIGN",
//       ],
//     });
//   } catch (err) {
//     console.error("Reversal error:", err);
//     res.status(500).json({ error: "Reversal failed" });
//   }
// });
//
/* --------------------------------------------------------
   Refund (TRTYPE=22)
--------------------------------------------------------- */
// router.post("/refund", async (req, res) => {
//   try {
//     const { error } = validateOrderRefund(req.body);
//     if (error) {
//       return res.status(400).json({ error: error.details[0].message });
//     }
//
//     const { orderId } = req.body;
//     const order = await OrderModel.findById(orderId);
//
//     if (!order || !order.paymentMeta) {
//       return res
//         .status(404)
//         .json({ error: "Order not found or missing payment metadata" });
//     }
//
//     const refundAmount = req.body.refundAmount || order.amount;
//
//     const currentAmount = order.amount - (order.refundAmount || 0);
//     if (refundAmount > currentAmount || refundAmount <= 0) {
//       return res.status(400).json({ error: "Invalid refund amount" });
//     }
//
//     const now = new Date();
//     const timestamp = now
//       .toISOString()
//       .replace(/[-:TZ.]/g, "")
//       .slice(0, 14);
//
//     const { CURRENCY, RRN, INT_REF, TERMINAL } = order.paymentMeta;
//
//     const fields = {
//       AMOUNT: refundAmount.toFixed(2),
//       CURRENCY,
//       ORDER: order.paymentOrderId,
//       RRN,
//       INT_REF,
//       TERMINAL,
//       TRTYPE: "22", // online reversal
//       TIMESTAMP: timestamp,
//       NONCE: generateRandomNonce(),
//     };
//
//     fields.P_SIGN = signWithPrivateKey(fields, "refund");
//
//     const response = await axios.post(
//       process.env.AZ_PROD_URL,
//       qs.stringify(fields),
//       {
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//       },
//     );
//
//     const parsed = qs.parse(response.data);
//     console.log("Refund response:", parsed);
//
//     if (parsed.ACTION === "0" && parsed.RC === "00") {
//       //if (parsed.includes("ACTION=0") && parsed.includes("RC=00")) {
//       order.refundAmount = (order.refundAmount || 0) + refundAmount;
//       order.milestones.refundedAt = now;
//       await order.save();
//       return res.json({ success: true, data: response.data });
//     } else {
//       return res.status(400).json({ success: false, data: response.data });
//     }
//   } catch (err) {
//     console.error("Refund error:", err);
//     res.status(500).json({ error: "Refund failed" });
//   }
// });

/* --------------------------------------------------------
   Export
--------------------------------------------------------- */
module.exports = {
  router,
};
