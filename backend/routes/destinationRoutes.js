const express = require("express");
const router = express.Router();

const Destination = require("../models/destinationModel");

// GET all
router.get("/", async (req, res) => {
  const data = await Destination.find();
  res.json(data);
});

// POST
router.post("/", async (req, res) => {
  const newData = new Destination(req.body);
  await newData.save();
  res.json(newData);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Destination.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Destination.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;