const express = require("express");
const router = express.Router();

const Article = require("../models/articleModel");

// GET all articles
router.get("/", async (req, res) => {
  const data = await Article.find();
  res.json(data);
});

// POST new article
router.post("/", async (req, res) => {
  const newArticle = new Article(req.body);
  await newArticle.save();
  res.json(newArticle);
});

// DELETE article
router.delete("/:id", async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE article
router.put("/:id", async (req, res) => {
  const updated = await Article.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;