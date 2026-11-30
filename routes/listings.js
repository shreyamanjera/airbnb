const express = require("express");
const listingController = require("../controllers/listings");
const multer = require("multer");
const path = require("path");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const router = express.Router();
let storage;
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_KEY && process.env.CLOUDINARY_SECRET) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_KEY,
    api_secret: process.env.CLOUDINARY_SECRET
  });
  storage = new CloudinaryStorage({
    cloudinary,
    params: { folder: "roamstay", allowed_formats: ["jpg", "jpeg", "png", "webp"] }
  });
} else {
  storage = multer.diskStorage({
    destination: path.join(__dirname, "../public/uploads"),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, "")}`)
  });
}
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => file.mimetype.startsWith("image/") ? cb(null, true) : cb(new Error("Only image files are allowed"))
});

router.get("/", listingController.renderHome);
router.get("/listings", listingController.index);
router.get("/listings/new", listingController.isLoggedIn, listingController.newForm);
router.post("/listings", listingController.isLoggedIn, upload.single("image"), listingController.create);
router.get("/listings/:id", listingController.show);
router.get("/listings/:id/edit", listingController.isLoggedIn, listingController.isOwner, listingController.editForm);
router.put("/listings/:id", listingController.isLoggedIn, listingController.isOwner, upload.single("image"), listingController.update);
router.delete("/listings/:id", listingController.isLoggedIn, listingController.isOwner, listingController.destroy);
router.post("/listings/:id/reviews", listingController.isLoggedIn, listingController.createReview);
router.delete("/listings/:id/reviews/:reviewId", listingController.isLoggedIn, listingController.deleteReview);

module.exports = router;
