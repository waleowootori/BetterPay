// backend/utils/interswitch.js
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const getAccessToken = async () => {
  try {
    const clientId = process.env.INTERSWITCH_CLIENT_ID;
    const clientSecret = process.env.INTERSWITCH_CLIENT_SECRET;

    // Base64 encode clientId:clientSecret
    const authString = Buffer.from(`${clientId}:${clientSecret}`).toString(
      "base64",
    );

    const response = await axios.post(
      "https://qa.interswitchng.com/passport/oauth/token",
      "grant_type=client_credentials&scope=profile",
      {
        headers: {
          Authorization: `Basic ${authString}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    return response.data.access_token;
  } catch (error) {
    console.error(
      "Error getting Interswitch token:",
      error.response?.data || error.message,
    );
    throw error;
  }
};
