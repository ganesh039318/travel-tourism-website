require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT||3000;

app.use(cors());
app.use(express.json());

console.log("SERVER.JS LOADED");

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/project.html");
});

app.get("/test", (req, res) => {
  res.send("TEST WORKING");
});

app.get("/weather", async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({
      error: "City is required"
    });
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.message || "Weather data not found"
      });
    }

    res.json({
      city: data.name,
      temperature: data.main.temp,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      condition: data.weather[0].description
    });

  } catch (error) {
    console.error("Weather Error:", error);

    res.status(500).json({
      error: "Weather information could not be loaded"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
