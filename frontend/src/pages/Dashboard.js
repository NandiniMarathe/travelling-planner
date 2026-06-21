import { useEffect, useState } from "react";
import API from "../services/api";
import TripCard from "../components/TripCard";

function Dashboard() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await API.get("/trips");
        setTrips(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchTrips();
  }, []);

  // 🔥 DELETE FROM UI
  const handleDelete = (id) => {
    const updatedTrips = trips.filter((trip) => trip._id !== id);
    setTrips(updatedTrips);
  };

  return (
    <div className="container">
      <h1>📊 My Trips Dashboard</h1>

      {trips.length === 0 ? (
        <p>No trips found</p>
      ) : (
        trips.map((trip) => (
          <TripCard
            key={trip._id}
            trip={trip}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
}

export default Dashboard;