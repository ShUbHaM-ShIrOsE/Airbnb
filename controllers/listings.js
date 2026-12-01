const listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
  const allListings = await listing.find({});
  res.render("./listings/index.ejs", { allListings });
};

module.exports.renderNewForm = async (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const foundListing = await listing
    .findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!foundListing) {
    req.flash("error", "listing u reqested doesnt exist");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing: foundListing });
};

module.exports.createListing = async (req, res, next) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: `${req.body.listing.location}, ${req.body.listing.country}`,
      limit: 1,
    })
    .send();

  const newListing = new listing(req.body.listing);

  newListing.owner = req.user._id;
  if (req.file) {
    newListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }
  newListing.geometry = response.body.features[0].geometry;
  await newListing.save();
  req.flash("success", "new listing created");
  res.redirect("/listings");
};

module.exports.renderEditform = async (req, res) => {
  let { id } = req.params;
  const foundListing = await listing.findById(id);
  if (!foundListing) {
    req.flash("error", "listing u reqested doesnt exist");
    return res.redirect("/listings");
  }

  let originalImageUpload = foundListing.image.url;
  originalImageUrl = originalImageUpload.replace(
    "/upload",
    "/upload/h_250,w_300",
  );
  res.render("listings/edit.ejs", { foundListing, originalImageUpload });
};

module.exports.updateListings = async (req, res) => {
  const { id } = req.params;
  const foundListing = await listing.findById(id);
  Object.assign(foundListing, req.body.listing);

  if (req.file) {
    foundListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  await foundListing.save();
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListings = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", "listing deleted");
  res.redirect("/listings");
};
