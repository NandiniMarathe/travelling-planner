const Trip = require("../models/Trip");
const { generateItinerary } = require("../services/geminiService");

// Create Trip
const createTrip = async (req, res) => {
  try {
    const { destination, days, budget, interests } = req.body;

    const itinerary = await generateItinerary(
      destination,
      days,
      budget,
      interests
    );

    const trip = await Trip.create({
      destination,
      days,
      budget,
      interests,
      itinerary,
    });

    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({
      message: "Trip creation failed",
      error: error.message,
    });
  }
};

// Get All Trips
const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 });

    res.status(200).json(trips);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch trips",
      error: error.message,
    });
  }
};

// Get Single Trip
const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    res.status(200).json(trip);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch trip",
      error: error.message,
    });
  }
};

// Delete Trip
const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    res.status(200).json({
      message: "Trip deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete trip",
      error: error.message,
    });
  }
};

module.exports = {
  createTrip,
  getTrips,
  getTripById,
  deleteTrip,
};