const express = require("express");
const passport = require("passport");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

router.get("/signup", (req, res) => res.render("auth/signup", { pageTitle: "Create account | RoamStay" }));
router.post("/signup", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      req.flash("error", "Please complete all fields.");
      return res.redirect("/signup");
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      req.flash("error", "An account already exists with that email.");
      return res.redirect("/signup");
    }
    const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
    req.login(user, (error) => {
      if (error) return next(error);
      req.flash("success", "Welcome to RoamStay!");
      res.redirect("/listings");
    });
  } catch (error) { next(error); }
});

router.get("/login", (req, res) => res.render("auth/login", { pageTitle: "Log in | RoamStay" }));
router.post("/login", passport.authenticate("local", {
  successRedirect: "/listings",
  failureRedirect: "/login",
  failureFlash: true
}));
router.post("/logout", (req, res, next) => {
  req.logout((error) => error ? next(error) : res.redirect("/"));
});

module.exports = router;
