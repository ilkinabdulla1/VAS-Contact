require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const {
  ApiAuthorization,
  DashboardAuthorization,
} = require("./middleware/auth");

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
//app.use(express.urlencoded({ extended: true })); // for form-urlencoded bodies

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Admin Router
const mainSettingsAdmin = require("./router/admin/mainSettings");
const contactSettingAdmin = require("./router/admin/contactSetting");
const bannerAdmin = require("./router/admin/banner");
const partnerAdmin = require("./router/admin/partner");
const aboutAdmin = require("./router/admin/about");
const serviceAdmin = require("./router/admin/service");
const faqAdmin = require("./router/admin/faq");
const galeryAdmin = require("./router/admin/galery");
const user = require("./router/admin/user");
const countAdmin = require("./router/admin/count");
const serviceForSellingAdmin = require("./router/admin/serviceForSelling");
const orderAdmin = require("./router/admin/order");
const auth = require("./router/admin/auth");

// Client Router
const mainSettingsClient = require("./router/client/mainSettings");
const contactSettingClient = require("./router/client/contactSetting");
const bannerClient = require("./router/client/banner");
const partnerClient = require("./router/client/partner");
const aboutClient = require("./router/client/about");
const serviceClient = require("./router/client/service");
const faqClient = require("./router/client/faq");
const galeryClient = require("./router/client/galery");
const countClient = require("./router/client/count");
const userClient = require("./router/client/user");
const serviceForSellingClient = require("./router/client/serviceForSelling");
const orderClient = require("./router/client/order");
const authClient = require("./router/client/auth");
const { router: azericardRouter } = require("./router/client/azericard");
const connectdb = require("./config/connectdb");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/client/serviceForSelling", serviceForSellingClient);
app.use("/api/client/order", orderClient);

app.use("/api/auth/client", authClient);
app.use("/api/auth", auth);

app.use(ApiAuthorization);

//Client API
app.use("/api/client/mainSetting", mainSettingsClient);
app.use("/api/client/contactSetting", contactSettingClient);
app.use("/api/client/banner", bannerClient);
app.use("/api/client/partner", partnerClient);
app.use("/api/client/about", aboutClient);
app.use("/api/client/service", serviceClient);
app.use("/api/client/faq", faqClient);
app.use("/api/client/galery", galeryClient);
app.use("/api/client/count", countClient);
app.use("/api/client/user", userClient);
app.use("/payment", azericardRouter);

// Admin Api
//app.use(DashboardAuthorization);
app.use("/api/admin/mainSetting", mainSettingsAdmin);
app.use("/api/admin/contactSetting", contactSettingAdmin);
app.use("/api/admin/banner", bannerAdmin);
app.use("/api/admin/partner", partnerAdmin);
app.use("/api/admin/about", aboutAdmin);
app.use("/api/admin/service", serviceAdmin);
app.use("/api/admin/faq", faqAdmin);
app.use("/api/admin/galery", galeryAdmin);
app.use("/api/admin/user", user);
app.use("/api/admin/count", countAdmin);
app.use("/api/admin/serviceForSelling", serviceForSellingAdmin);
app.use("/api/admin/order", orderAdmin);

connectdb();
app.listen(7000, () => {
  console.log("Server is running on port 7000");
});
