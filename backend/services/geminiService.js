const generateItinerary = async (
  destination,
  days,
  budget,
  interests
) => {
  return {
    destination,
    days: [
      {
        day: 1,
        activities: [
          {
            title: "Visit City Center",
            description: "Explore famous attractions"
          }
        ]
      },
      {
        day: 2,
        activities: [
          {
            title: "Food Tour",
            description: "Try local cuisine"
          }
        ]
      }
    ],
    estimatedBudget: {
      food: "$150",
      travel: "$200",
      stay: "$300",
      activities: "$100"
    },
    hotels: [
      {
        name: "Budget Inn",
        type: "budget"
      },
      {
        name: "Grand Hotel",
        type: "mid"
      }
    ]
  };
};

module.exports = { generateItinerary };