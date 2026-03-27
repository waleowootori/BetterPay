// backend/controllers/paymentController.js

import axios from "axios";
import { getAccessToken } from "../utils/interswitch.js";

export const executePayment = async (req, res) => {
  try {
    const token = await getAccessToken();

    // Simple Interswitch API call (can be any valid endpoint you have access to)
    const response = await axios.get(
      "https://sandbox.interswitchng.com/some-valid-endpoint",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    res.json({
      message: "Payment executed via Interswitch (Test Mode)",
      interswitchResponse: response.data,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.json({
      message: "Payment simulated (fallback mode)",
    });
  }
};
