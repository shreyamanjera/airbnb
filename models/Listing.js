const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  category: { type: String, default: "Other" },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6" },
  rating: { type: Number, default: 4.8 },
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "Review" }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.models.Listing || mongoose.model("Listing", listingSchema);
