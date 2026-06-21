import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function CreateTrip() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("medium");
  const [interests, setInterests] = useState("");

  const navigate = useNavigate();

 const generateTrip = async () => {
  try {
    console.log("DATA:", destination, days, budget, interests);

    const res = await API.post("/trips/generate", {
      destination,
      days: Number(days),
      budget,
      interests: interests.split(",").map(i => i.trim())
    });

    console.log("SUCCESS:", res.data);

    alert("Trip Created Successfully!");
    navigate("/dashboard");

  } catch (error) {
    console.log("ERROR:", error.response?.data || error.message);
    alert("Trip creation failed");
  }
};
  return (
    <div className="container">
      <h1>Create Trip ✈️</h1>

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <input
        type="number"
        placeholder="Days"
        value={days}
        onChange={(e) => setDays(e.target.value)}
      />

      <select value={budget} onChange={(e) => setBudget(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input
        placeholder="food, culture, shopping"
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
      />

      <h3>Preview</h3>
      <p><b>Destination:</b> {destination}</p>
      <p><b>Days:</b> {days}</p>
      <p><b>Budget:</b> {budget}</p>
      <p><b>Interests:</b> {interests}</p>

      {/* ✅ CENTER BUTTON */}
      <div className="btn-wrapper">
        <button onClick={generateTrip}>
          Generate Trip
        </button>
      </div>
    </div>
  );
}

export default CreateTrip;