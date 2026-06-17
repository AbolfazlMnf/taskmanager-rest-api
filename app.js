require("dotenv").config({ path: "./.env" });
const connectDB = require("./config/db");
const handleErrors = require("./middlewares/errors");

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const adminRoutes = require("./routes/admin");
const avatarRoutes = require("./routes/avatar");
const tokenRoutes = require("./routes/token");
// const { setHeader } = require("./middlewares/headers");

const express = require("express");
const fileUpload = require("express-fileupload");
const path = require("path");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

// disable header
app.disable("x-powered-by");

// body parser
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
// app.use(setHeader);
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.use(cookieParser());

//connect mongodb
connectDB();

// fileUpload
app.use(fileUpload());

// statics
app.use(express.static(path.join(process.cwd(), "public")));

// routes
app.use("/auth", authRoutes);
app.use(taskRoutes);
app.use("/admin", adminRoutes);
app.use(avatarRoutes);
app.use(tokenRoutes);

// handleErrors
app.use(handleErrors);

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`server is running on port : ${port}`);
});
