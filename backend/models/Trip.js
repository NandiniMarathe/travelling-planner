const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    destination: {
      type: String,
      required: true,
    },
    days: Number,
    budget: String,
    interests: [String],
    itinerary: Object,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Trip", tripSchema);