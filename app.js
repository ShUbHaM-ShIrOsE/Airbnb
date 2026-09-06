const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const listing = require("./models/listing");
const app = express();
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);

app.listen(8080, () => {
  console.log("server is running!");
});

app.get("/", (req, res) => {
  res.send("hi iam groot!!!");
});

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/AirBNB");
}

main()
  .then(() => {
    console.log("connected to mongo");
  })
  .catch((err) => console.log(err));

app.get("/listings", async (req, res) => {
  const allListings = await listing.find({});
  res.render("./listings/index.ejs", { allListings });
});

app.get("/listings/new", async (req, res) => {
  res.render("listings/new.ejs");
});

app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const foundListing = await listing.findById(id);
  res.render("listings/show.ejs", { listing: foundListing });
});

app.post("/listings", async (req, res) => {
  // let { title, description, image, price, country, location } = req.body;
  let newListing = new listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
});

app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const foundListing = await listing.findById(id);
  res.render("listings/edit.ejs", { foundListing });
});

app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect(`/listings/${id}`);
});

app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let deletedListing = await listing.findByIdAndDelete(id);
  console.log(deletedListing);
  res.redirect("/listings");
});
