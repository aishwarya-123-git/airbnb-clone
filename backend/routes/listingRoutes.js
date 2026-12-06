const express = require("express");
const router = express.Router();

const Listing = require("../models/Listing");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE Listing - Protected
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, location, pricePerNight, images } = req.body;

    const listing = await Listing.create({
      title,
      description,
      location,
      pricePerNight,
      images,
      host: req.user.id,
    });

    res.status(201).json({
      message: "Listing created successfully",
      listing,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ All Listings - Public
router.get("/", async (req, res) => {
  try {
    const listings = await Listing.find();
    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ Single Listing - Public
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    res.status(200).json(listing);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE Listing - Protected
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, description, location, pricePerNight, images } = req.body;

    const listing = await Listing.findOneAndUpdate(
      {
        _id: req.params.id,
        host: req.user.id,
      },
      {
        title,
        description,
        location,
        pricePerNight,
        images,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found or you are not the owner",
      });
    }

    res.status(200).json({
      message: "Listing updated successfully",
      listing,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE Listing - Protected
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findOneAndDelete({
      _id: req.params.id,
      host: req.user.id,
    });

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found or you are not the owner",
      });
    }

    res.status(200).json({
      message: "Listing deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
