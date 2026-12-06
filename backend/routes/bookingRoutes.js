const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE Booking - Protected
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { listing, checkIn, checkOut, totalPrice } = req.body;

    const booking = await Booking.create({
      listing,
      guest: req.user.id,
      checkIn,
      checkOut,
      totalPrice,
    });

    res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ All Bookings - Protected
router.get("/", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({
      guest: req.user.id,
    });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ Single Booking - Protected
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      guest: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE Booking - Protected
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { checkIn, checkOut, totalPrice, status } = req.body;

    const booking = await Booking.findOneAndUpdate(
      {
        _id: req.params.id,
        guest: req.user.id,
      },
      { checkIn, checkOut, totalPrice, status },
      { new: true, runValidators: true },
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.status(200).json({
      message: "Booking updated successfully",
      booking,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE Booking - Protected
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findOneAndDelete({
      _id: req.params.id,
      guest: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.status(200).json({
      message: "Booking deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
