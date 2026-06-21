const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTrip,
  getTrips,
  getTripById,
  deleteTrip,
} = require("../controllers/tripController");

router.post("/generate", protect, createTrip);
router.get("/", protect, getTrips);
router.get("/:id", protect, getTripById);
router.delete("/:id", protect, deleteTrip);

module.exports = router;