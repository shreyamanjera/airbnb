const Listing = require("../models/Listing");
const Review = require("../models/Review");
const mongoose = require("mongoose");

const featuredListings = [
  {
    id: "demo-1",
    title: "Seaside Escape",
    location: "Goa, India",
    price: 7500,
    category: "Beach",
    description: "A sunlit coastal retreat steps from the water.",
    rating: "4.92",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-2",
    title: "Mountain Glass Cabin",
    location: "Manali, India",
    price: 8900,
    category: "Cabin",
    description: "Wake up to forest views in a secluded modern cabin.",
    rating: "4.88",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-3",
    title: "Quiet Heritage Home",
    location: "Jaipur, India",
    price: 6200,
    category: "Heritage",
    description: "A peaceful heritage stay full of handcrafted details.",
    rating: "4.95",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-4",
    title: "City Skyline Loft",
    location: "Mumbai, India",
    price: 9800,
    category: "City",
    description: "A stylish city base with expansive skyline views.",
    rating: "4.81",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
  }
];

const moreStays = [
  {
    id: "demo-5", title: "Palm Grove Villa", location: "Alibaug, India", price: 11200,
    description: "A private villa with a pool, garden, and breezy coastal interiors.",
    rating: "4.90", category: "Beach",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-6", title: "The Alpine Hideaway", location: "Srinagar, India", price: 7600,
    description: "A peaceful mountain home surrounded by pine trees and fresh air.",
    rating: "4.87", category: "Cabin",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-7", title: "Blue Door Haveli", location: "Udaipur, India", price: 5400,
    description: "A lovingly restored haveli close to the old city's lakeside lanes.",
    rating: "4.96", category: "Heritage",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-8", title: "Garden Courtyard House", location: "Kochi, India", price: 6800,
    description: "A calm, leafy home with a shaded courtyard in historic Fort Kochi.",
    rating: "4.89", category: "Heritage",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-9", title: "Sunset Beach Cottage", location: "Varkala, India", price: 4900,
    description: "A relaxed cottage near the cliff, with the sea just around the corner.",
    rating: "4.84", category: "Beach",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-10", title: "Pine & Peak Lodge", location: "Shimla, India", price: 8200,
    description: "A warm timber lodge with beautiful views across the Himalayan foothills.",
    rating: "4.91", category: "Cabin",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-11", title: "The Art Deco Apartment", location: "Mumbai, India", price: 7200,
    description: "A light-filled city apartment with thoughtful vintage details.",
    rating: "4.82", category: "City",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-12", title: "Tea Garden Bungalow", location: "Munnar, India", price: 9300,
    description: "A quiet bungalow tucked into rolling tea gardens and misty hills.",
    rating: "4.94", category: "Countryside",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-13", title: "Modern Desert Retreat", location: "Jaisalmer, India", price: 10500,
    description: "A contemporary desert stay inspired by the colors of the Thar.",
    rating: "4.88", category: "Heritage",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-14", title: "Lakeside Wooden Cottage", location: "Nainital, India", price: 6400,
    description: "A snug lakeside escape with a balcony for slow mornings.",
    rating: "4.86", category: "Cabin",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-15", title: "Coastal House of Light", location: "Pondicherry, India", price: 8800,
    description: "An airy seaside home just a short walk from the promenade.",
    rating: "4.93", category: "Beach",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "demo-16", title: "Old Quarter Studio", location: "Delhi, India", price: 5800,
    description: "A characterful studio surrounded by the city's food and culture.",
    rating: "4.80", category: "City",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80"
  }
];
const allSampleStays = [...featuredListings, ...moreStays];

module.exports.renderHome = (req, res) => {
  res.render("home", {
    pageTitle: "RoamStay | Find your next stay",
    listings: featuredListings
  });
};

const dbReady = () => mongoose.connection.readyState === 1;

module.exports.index = async (req, res, next) => {
  try {
    const search = (req.query.search || "").trim();
    const category = req.query.category || "";
    const sort = req.query.sort || "featured";
    const sampleListings = allSampleStays.filter((listing) => {
      const matchesSearch = !search || `${listing.title} ${listing.location}`.toLowerCase().includes(search.toLowerCase());
      return matchesSearch && (!category || listing.category === category);
    });
    let listings = sampleListings;
    if (dbReady()) {
      const query = {};
      if (search) query.$or = [
        { title: new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") },
        { location: new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") }
      ];
      if (category) query.category = category;
      const databaseListings = await Listing.find(query).populate("owner");
      listings = [...sampleListings, ...databaseListings];
    }
    if (sort === "price-low") listings.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "price-high") listings.sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === "rating") listings.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    res.render("listings/index", { pageTitle: "Explore stays | RoamStay", listings, search, category, sort });
  } catch (error) { next(error); }
};

module.exports.newForm = (req, res) => res.render("listings/new", { pageTitle: "Create a listing | RoamStay" });

module.exports.create = async (req, res, next) => {
  try {
    if (!dbReady()) { req.flash("error", "MongoDB is unavailable. Connect MONGODB_URI to create listings."); return res.redirect("/listings"); }
    const image = req.file ? (req.file.path || `/uploads/${req.file.filename}`) : req.body.image;
    await Listing.create({ ...req.body, image, owner: req.user._id });
    req.flash("success", "Your listing has been created.");
    res.redirect("/listings");
  } catch (error) { next(error); }
};

module.exports.show = async (req, res, next) => {
  try {
    if (req.params.id.startsWith("demo-")) {
      const demoListing = allSampleStays.find((item) => item.id === req.params.id);
      if (!demoListing) return res.status(404).render("error", { pageTitle: "Listing not found", message: "This listing could not be found." });
      return res.render("listings/show", { pageTitle: `${demoListing.title} | RoamStay`, listing: demoListing });
    }
    if (dbReady()) {
      const listing = await Listing.findById(req.params.id).populate("owner").populate({ path: "reviews", populate: { path: "author" } });
      if (!listing) return res.status(404).render("error", { pageTitle: "Listing not found", message: "This listing could not be found." });
      return res.render("listings/show", { pageTitle: `${listing.title} | RoamStay`, listing });
    }
    const listing = allSampleStays.find((item) => item.id === req.params.id);
    if (!listing) return res.status(404).render("error", { pageTitle: "Listing not found", message: "This listing could not be found." });
    res.render("listings/show", { pageTitle: `${listing.title} | RoamStay`, listing });
  } catch (error) { next(error); }
};

module.exports.editForm = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.redirect("/listings");
    res.render("listings/edit", { pageTitle: "Edit listing | RoamStay", listing });
  } catch (error) { next(error); }
};

module.exports.update = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (req.file) req.body.image = req.file.path || `/uploads/${req.file.filename}`;
    Object.assign(listing, req.body);
    await listing.save();
    req.flash("success", "Listing updated.");
    res.redirect(`/listings/${listing._id}`);
  } catch (error) { next(error); }
};

module.exports.destroy = async (req, res, next) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    req.flash("success", "Listing deleted.");
    res.redirect("/listings");
  } catch (error) { next(error); }
};

module.exports.createReview = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    const review = await Review.create({ ...req.body, author: req.user._id });
    listing.reviews.push(review._id);
    await listing.save();
    req.flash("success", "Thanks for your review.");
    res.redirect(`/listings/${listing._id}`);
  } catch (error) { next(error); }
};

module.exports.deleteReview = async (req, res, next) => {
  try {
    await Review.findByIdAndDelete(req.params.reviewId);
    await Listing.findByIdAndUpdate(req.params.id, { $pull: { reviews: req.params.reviewId } });
    req.flash("success", "Review deleted.");
    res.redirect(`/listings/${req.params.id}`);
  } catch (error) { next(error); }
};

module.exports.isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  req.flash("error", "Please log in first.");
  res.redirect("/login");
};

module.exports.isOwner = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing || !listing.owner || !listing.owner.equals(req.user._id)) {
      req.flash("error", "You do not have permission to do that.");
      return res.redirect(`/listings/${req.params.id}`);
    }
    next();
  } catch (error) { next(error); }
};
