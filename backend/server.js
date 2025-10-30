const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory events storage (simple array). This avoids requiring a database.
// Each event: { id, title, description, location, date, maxParticipants, currentParticipants }
const events = [];
let nextId = 1;

app.get("/", (req, res) => res.send("API running"));

// Create an event
app.post("/api/events", (req, res) => {
  const { title, description, location, date, maxParticipants, currentParticipants, latitude, longitude } = req.body;

  // Basic validation
  if (!title || !location || !date || maxParticipants == null) {
    return res.status(400).json({ error: "Missing required fields: title, location, date, maxParticipants" });
  }

  const parsedMax = Number(maxParticipants);
  const parsedCurrent = currentParticipants == null ? 0 : Number(currentParticipants);
  if (Number.isNaN(parsedMax) || parsedMax < 0) {
    return res.status(400).json({ error: "maxParticipants must be a non-negative number" });
  }
  if (Number.isNaN(parsedCurrent) || parsedCurrent < 0) {
    return res.status(400).json({ error: "currentParticipants must be a non-negative number" });
  }

  // Validate date
  const eventDate = new Date(date);
  if (isNaN(eventDate.getTime())) {
    return res.status(400).json({ error: "Invalid date format. Use an ISO date string." });
  }

  const event = {
    id: String(nextId++),
    title: String(title),
    description: description == null ? "" : String(description),
    location: String(location),
    date: eventDate.toISOString(),
    maxParticipants: parsedMax,
    currentParticipants: parsedCurrent,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Optional coordinates (allow numbers or numeric strings)
  const lat = latitude != null ? Number(latitude) : null;
  const lng = longitude != null ? Number(longitude) : null;
  if (lat != null && !Number.isNaN(lat) && lng != null && !Number.isNaN(lng)) {
    event.latitude = lat;
    event.longitude = lng;
  }

  events.push(event);
  return res.status(201).json(event);
});

// List all events, optional ?location=filter (case-insensitive substring)
app.get("/api/events", (req, res) => {
  const { location } = req.query;
  if (location) {
    const filter = String(location).toLowerCase();
    const filtered = events.filter(e => e.location && e.location.toLowerCase().includes(filter));
    return res.json(filtered);
  }
  return res.json(events);
});

// Get event details by id
app.get("/api/events/:id", (req, res) => {
  const { id } = req.params;
  const event = events.find(e => e.id === id);
  if (!event) return res.status(404).json({ error: "Event not found" });
  return res.json(event);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
