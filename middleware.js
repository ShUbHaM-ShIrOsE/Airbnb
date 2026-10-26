module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.flash("error", "U must be logged in!!");
  }
  return res.redirect("/login");
  next();
};
