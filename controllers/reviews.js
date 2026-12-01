const listing = require("../models/listing");
const Review = require("../models/reviews.js");

module.exports.createReview = async (req, res) => {
  const { id } = req.params;
  const foundListing = await listing.findById(id);
  const newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  foundListing.reviews.push(newReview);
  await newReview.save();
  await foundListing.save();
  console.log("new review saved");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteReview = async (req, res) => {
  let { id, reviewId } = req.params;
  await listing.findByIdAndUpdate(id, {
    $pull: {
      reviews: reviewId,
    },
  });
  await Review.findByIdAndDelete(reviewId);
  res.redirect(`/listings/${id}`);
};
