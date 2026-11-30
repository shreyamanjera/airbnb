require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const { MongoStore } = require("connect-mongo");
const listingRoutes = require("./routes/listings");
const authRoutes = require("./routes/auth");
const User = require("./models/User");

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
const mongoUri = process.env.MONGODB_URI;
const sessionSecret = process.env.SESSION_SECRET;

if (!mongoUri || !sessionSecret) {
  throw new Error("MONGODB_URI and SESSION_SECRET must be configured before starting the application.");
}
if (isProduction && /mongodb:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::|\/)/i.test(mongoUri)) {
  throw new Error("MONGODB_URI must point to a cloud-accessible MongoDB deployment in production.");
}

// The module is cached while a Vercel function instance is warm. Keeping this
// promise globally also prevents concurrent invocations from opening duplicate
// MongoDB connections in the same instance.
const connection = global.__roamstayMongoConnection || mongoose.connect(mongoUri, {
  serverSelectionTimeoutMS: 5000
});
global.__roamstayMongoConnection = connection;
connection.catch((error) => {
  global.__roamstayMongoConnection = null;
  console.warn("MongoDB unavailable:", error.message);
});

// Tell Express where EJS templates live and use EJS to render HTML pages.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

if (isProduction) app.set("trust proxy", 1);
app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  // A database-backed store is required in serverless production because the
  // function filesystem and memory are not shared between invocations.
  ...(isProduction ? { store: MongoStore.create({ clientPromise: connection.then((db) => db.getClient()) }) } : {}),
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7, secure: isProduction, httpOnly: true, sameSite: "lax" }
}));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy({ usernameField: "email" }, async (email, password, done) => {
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await user.verifyPassword(password))) return done(null, false, { message: "Invalid email or password." });
    return done(null, user);
  } catch (error) {
    return done(error);
  }
}));
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try { done(null, await User.findById(id)); } catch (error) { done(error); }
});

app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

app.use("/", listingRoutes);
app.use("/", authRoutes);

app.use((req, res) => {
  res.status(404).render("error", {
    pageTitle: "Page Not Found",
    message: "Sorry, we couldn't find the page you were looking for."
  });
});

if (require.main === module) app.listen(PORT, () => console.log(`RoamStay is running at http://localhost:${PORT}`));
module.exports = app;
