require("dotenv").config();
const express = require("express");
const cors = require("cors");
const twilio = require("twilio");

const app = express();
app.use(cors());
app.use(express.json());

// Twilio client
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
const FROM = process.env.TWILIO_PHONE_NUMBER;

app.post("/send-alert", async (req, res) => {
  const { name, emergency_contact, latitude, longitude } = req.body;

  try {
    await client.messages.create({
      body: `🚨 RESQ Alert!
${name} triggered RESQ
📍 Location: https://maps.google.com/?q=${latitude},${longitude}`,
      from: FROM,
      to: `+91${emergency_contact}`, // emergency contact from Firestore
    });

    res.status(200).json({ message: "Alert sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send alert" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
