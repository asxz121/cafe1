const express = require("express");
const moment = require("moment");
const path = require("path");
const _ = require("underscore");
const app = express();
const hbs = require("hbs");
const paginate = require("handlebars-paginate");
const numeral = require('numeral');

require("dotenv").config();
const connectDB = require("./src/db/mongoose");

const branchRoutes = require("./src/routes/branch");
const userRoutes = require("./src/routes/user");
const companyRoutes = require("./src/routes/company");
const employeeRoutes = require("./src/routes/employee");
const itemRoutes = require("./src/routes/item");
const salesRoutes = require("./src/routes/sales");
const storeRoutes = require("./src/routes/store");
const custodyRoutes = require("./src/routes/custody");
const requestRoutes = require("./src/routes/custodyRequest");
const invoiceRoutes = require("./src/routes/invoice");
const salaryRoutes = require("./src/routes/salary");
const financialRoutes = require("./src/routes/financial");
const dailyIncomeRoutes = require("./src/routes/dailyIncome");
const indexRoutes = require("./src/routes/index");
const taxValueRoutes = require("./src/routes/taxValue");

const cookieParser = require("cookie-parser");

const port = process.env.PORT || 3000;

// Security middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

hbs.localsAsTemplateData(app);
hbs.registerPartials(path.join(__dirname, "./public/partials"));
hbs.registerHelper("paginate", paginate);
hbs.registerHelper("json", function (content) {
  if (!content || _.isEqual(content, {})) {
    console.log("content ", content);
    return " ";
  }
  return JSON.stringify(content);
});
hbs.registerHelper("check", function (value) {
  if (!value) {
    return "لا يوجد";
  }
  return value;
});
hbs.registerHelper("isChecked", function (value) {
  console.log(value)
  if (!value) {
    return "";
  }
  return "checked";
});
hbs.registerHelper("isBlocked", function (value) {
  if (!value) {
    return "checked";
  }
  return "";
});
hbs.registerHelper("ifEquals", function (arg1, arg2, options) {
  return arg1 == arg2 ? options.fn(this) : options.inverse(this);
});
hbs.registerHelper("ifNotEquals", function (arg1, arg2, options) {
  return arg1 != arg2 ? options.fn(this) : options.inverse(this);
});
hbs.registerHelper("incremented", function (index) {
  index++;
  return index;
});
hbs.registerHelper("forLoop", function (n, block) {
  let accum = "";
  for (let i = 0; i < n; ++i) accum += block.fn(i);
  return accum;
});
hbs.registerHelper("formatDate", function (datetime) {
  if (!datetime) {
    return "--";
  }
  return moment(datetime).format("YYYY-MM-DD");
});
hbs.registerHelper("formatDateTime", function (datetime) {
  if (!datetime) {
    return "--";
  }
  return moment(datetime).format("YYYY-MM-DD hh:mm");
});
hbs.registerHelper("checkOrZeror", function (value) {
  if (!value) {
    return 0;
  }
  return value;
});
hbs.registerHelper("toFixed", function (value) {
  if (value) {
    return parseFloat(value).toFixed(2);
  }

  return 0;
});
hbs.registerHelper("todayDate", function () {
  new Date();
});
hbs.registerHelper("isDisabled", function (isDisabled) {
  return isDisabled ? "disabled" : "";
});
hbs.registerHelper("multiply", function (val1, val2) {
  return val1 * val2;
});
hbs.registerHelper("checkColor", function (value) {
  if (!value) {
    return "not-set";
  }
  return "";
});
hbs.registerHelper("numeral", function (value) {
  if (!value) {
    return "00.00";
  }
  return numeral(value).format('0,0.00');
});

app.use(cookieParser());
app.use(express.static(path.join(__dirname, "./public")));
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "./public/views"));
app.use(function (req, res, next) {
  app.locals.expreq = req;
  next();
});
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Connect to MongoDB
connectDB();

app.use("/branches", branchRoutes);
app.use("/users", userRoutes);
app.use("/companies", companyRoutes);
app.use("/employees", employeeRoutes);
app.use("/items", itemRoutes);
app.use("/sales", salesRoutes);
app.use("/store", storeRoutes);
app.use("/custody", custodyRoutes);
app.use("/custodyRequest", requestRoutes);
app.use("/salary", salaryRoutes);
app.use("/invoice", invoiceRoutes);
app.use("/financial", financialRoutes);
app.use("/dailyIncome", dailyIncomeRoutes);
app.use("/taxValue", taxValueRoutes);

app.use("/", indexRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  
  if (err.name === 'ValidationError') {
    return res.status(400).render('error.hbs', {
      error: 'خطأ في البيانات المدخلة',
      message: err.message
    });
  }
  
  if (err.name === 'JsonWebTokenError') {
    return res.redirect('/users/login');
  }
  
  res.status(err.status || 500).render('error.hbs', {
    error: 'خطأ في الخادم',
    message: 'حدث خطأ غير متوقع'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('error.hbs', {
    error: 'الصفحة غير موجودة',
    message: 'الصفحة المطلوبة غير موجودة'
  });
});

app.listen(port, "", () => {
  console.log("Server has started on port", port);
});