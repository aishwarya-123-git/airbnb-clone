const express = require("express");
const router = express.Router();

const Review = require("../models/Review");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE Review - Protected
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { listing, rating, comment } = req.body;

    const review = await Review.create({
      listing,
      rating,
      comment,
      guest: req.user.id,
    });

    res.status(201).json({
      message: "Review created successfully",
      review,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ All Reviews - Public
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find();

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ Single Review - Public
router.get("/:id", async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    res.status(200).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE Review - Protected
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.findOneAndUpdate(
      {
        _id: req.params.id,
        guest: req.user.id,
      },
      { rating, comment },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!review) {
      return res.status(404).json({
        message: "Review not found or you are not the owner",
      });
    }

    res.status(200).json({
      message: "Review updated successfully",
      review,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE Review - Protected
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.id,
      guest: req.user.id,
    });

    if (!review) {
      return res.status(404).json({
        message: "Review not found or you are not the owner",
      });
    }

    res.status(200).json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
