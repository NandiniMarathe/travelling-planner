import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function TripDetails() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await API.get(`/trips/${id}`);
        setTrip(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchTrip();
  }, [id]);

  if (!trip) {
    return <h2 style={{ textAlign: "center" }}>Loading Trip...</h2>;
  }

  return (
    <div className="container">
      <h1>✈️ {trip.destination} Trip Plan</h1>

      {/* DAYS SECTION */}
      <h2>📅 Itinerary</h2>

      {trip.itinerary?.days?.map((day, index) => (
        <div className="card" key={index}>
          <h3>Day {day.day}</h3>

          {day.activities.map((act, i) => (
            <div key={i}>
              <p><b>📍 {act.title}</b></p>
              <p>{act.description}</p>
            </div>
          ))}
        </div>
      ))}

      {/* BUDGET */}
      <h2>💰 Budget</h2>
      <div className="card">
        <p>Food: {trip.itinerary?.estimatedBudget?.food}</p>
        <p>Travel: {trip.itinerary?.estimatedBudget?.travel}</p>
        <p>Stay: {trip.itinerary?.estimatedBudget?.stay}</p>
        <p>Activities: {trip.itinerary?.estimatedBudget?.activities}</p>
      </div>

      {/* HOTELS */}
      <h2>🏨 Hotels</h2>
      {trip.itinerary?.hotels?.map((hotel, i) => (
        <div className="card" key={i}>
          <p><b>{hotel.name}</b></p>
          <p>Type: {hotel.type}</p>
        </div>
      ))}
    </div>
  );
}

export default TripDetails;