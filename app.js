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
const mongoUri = process.env.MONGODB_URI || (process.env.VERCEL ? null : "mongodb://127.0.0.1:27017/roamstay");
if (process.env.VERCEL && (!mongoUri || !process.env.SESSION_SECRET)) {
  throw new Error("MONGODB_URI and SESSION_SECRET are required on Vercel");
}
const connection = mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
connection.catch((error) => console.warn("MongoDB unavailable:", error.message));

// Tell Express where EJS templates live and use EJS to render HTML pages.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

if (process.env.VERCEL) app.set("trust proxy", 1);
app.use(session({
  secret: process.env.SESSION_SECRET || "roamstay-development-secret",
  resave: false,
  saveUninitialized: false,
  ...(process.env.VERCEL ? { store: MongoStore.create({ clientPromise: connection.then(() => mongoose.connection.getClient()) }) } : {}),
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7, secure: !!process.env.VERCEL, httpOnly: true, sameSite: "lax" }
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
