import { useNavigate } from "react-router-dom";
import API from "../services/api";

function TripCard({ trip, onDelete }) {
  const navigate = useNavigate();

  // 🔥 DELETE API CALL
  const deleteTrip = async () => {
    try {
      await API.delete(`/trips/${trip._id}`);

      alert("Trip deleted successfully");

      // remove from UI
      onDelete(trip._id);

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="trip-card">
      <h2>📍 {trip.destination}</h2>

     <div className="trip-meta">
  <div className="meta-item">
    📅 <span className="label">Days:</span>
    <span className="value">{trip.days}</span>
  </div>

  <div className="meta-item">
    💰 <span className="label">Budget:</span>
    <span className="value">{trip.budget}</span>
  </div>
</div>

      <div className="btn-group">
        <button
          className="trip-btn"
          onClick={() => navigate(`/trip/${trip._id}`)}
        >
          View Details
        </button>

        <button
          className="delete-btn"
          onClick={deleteTrip}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TripCard;