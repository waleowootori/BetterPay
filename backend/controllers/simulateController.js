import axios from "axios";
import { getAccessToken } from "../utils/interswitch.js";

export const simulate = async (req, res) => {
  const { amount } = req.body;

  // Define fallback data upfront
  const fallbackResults = [
    { name: "Paystack", fee: amount * 0.015, fx: 1500, settlement: "Instant" },
    { name: "Flutterwave", fee: amount * 0.02, fx: 1485, settlement: "1 hour" },
    { name: "Wise", fee: amount * 0.01, fx: 1470, settlement: "Same day" },
    { name: "Stripe", fee: amount * 0.025, fx: 1490, settlement: "2 days" },
    { name: "Grey", fee: amount * 0.012, fx: 1488, settlement: "Instant" },
    { name: "Chipper", fee: amount * 0.018, fx: 1482, settlement: "30 mins" },
    {
      name: "Interswitch",
      fee: amount * 0.02,
      fx: 1495,
      settlement: "Instant",
    },
  ];
  const fallbackBestRoute = fallbackResults[0].name;

  let results = fallbackResults;
  let bestRoute = fallbackBestRoute;

  try {
    // Attempt to get token
    const token = await getAccessToken();

    // Only call Interswitch API if token exists
    if (token) {
      const response = await axios.post(
        "https://qa.interswitchng.com/passport/your-api-endpoint",
        { amount },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeout: 5000,
        },
      );

      if (response.data?.routes?.length > 0) {
        results = response.data.routes;
        bestRoute = results[0].name;
      }
    }
  } catch (error) {
    // Log the error, but continue with fallback
    console.error(
      "Simulation error (using fallback):",
      error.response?.data || error.message,
    );
  }

  // Always send response, fallback if API/token fails
  return res.json({
    results,
    bestRoute,
    message:
      results === fallbackResults
        ? "Using fallback data. Interswitch API failed."
        : "Interswitch API data",
  });
};
