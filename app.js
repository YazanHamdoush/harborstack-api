require("dotenv").config();
const express = require("express");
const app = express();

// ================= DATA =================
const data = require("./data");
let crews = data.crews;
let shifts = data.shifts;

// ================= MIDDLEWARE =================
app.use(express.json());

// LOGGER MIDDLEWARE
app.use((req, res, next) => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${req.ip}`
  );
  next();
});

// ================= UTIL =================
const generateId = (arr) => {
  return arr.length ? Math.max(...arr.map(e => e.id)) + 1 : 1;
};

// ================= CREWS =================

// GET ALL
app.get("/api/v1/crews", (req, res) => {
  res.status(200).json({ data: crews });
});

// GET BY ID
app.get("/api/v1/crews/:id", (req, res) => {
  const crew = crews.find(c => c.id === Number(req.params.id));

  if (!crew) {
    return res.status(404).json({ message: "Crew Not Found" });
  }

  res.status(200).json({ data: crew });
});

// CREATE
app.post("/api/v1/crews", (req, res) => {
  const newCrew = {
    id: generateId(crews),
    ...req.body
  };

  crews.push(newCrew);

  res.status(201).json({ data: newCrew });
});

// UPDATE
app.put("/api/v1/crews/:id", (req, res) => {
  const crew = crews.find(c => c.id === Number(req.params.id));

  if (!crew) {
    return res.status(404).json({ message: "Crew Not Found" });
  }

  Object.assign(crew, req.body);

  res.status(200).json({ data: crew });
});

// DELETE
app.delete("/api/v1/crews/:id", (req, res) => {
  const exists = crews.some(c => c.id === Number(req.params.id));

  if (!exists) {
    return res.status(404).json({ message: "Crew Not Found" });
  }

  crews = crews.filter(c => c.id !== Number(req.params.id));

  res.status(200).json({ message: "Crew Deleted" });
});

// ================= SHIFTS =================

// GET ALL
app.get("/api/v1/shifts", (req, res) => {
  res.status(200).json({ data: shifts });
});

// GET BY ID
app.get("/api/v1/shifts/:id", (req, res) => {
  const shift = shifts.find(s => s.id === Number(req.params.id));

  if (!shift) {
    return res.status(404).json({ message: "Shift Not Found" });
  }

  res.status(200).json({ data: shift });
});

// CREATE
app.post("/api/v1/shifts", (req, res) => {
  const newShift = {
    id: generateId(shifts),
    ...req.body
  };

  shifts.push(newShift);

  res.status(201).json({ data: newShift });
});

// UPDATE
app.put("/api/v1/shifts/:id", (req, res) => {
  const shift = shifts.find(s => s.id === Number(req.params.id));

  if (!shift) {
    return res.status(404).json({ message: "Shift Not Found" });
  }

  Object.assign(shift, req.body);

  res.status(200).json({ data: shift });
});

// DELETE
app.delete("/api/v1/shifts/:id", (req, res) => {
  const exists = shifts.some(s => s.id === Number(req.params.id));

  if (!exists) {
    return res.status(404).json({ message: "Shift Not Found" });
  }

  shifts = shifts.filter(s => s.id !== Number(req.params.id));

  res.status(200).json({ message: "Shift Deleted" });
});

// ================= 404 =================
app.use( (req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});

// ================= SERVER =================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});