const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createRoadmap,
  saveRoadmap,
  getRoadmaps,
  toggleTopic,
  deleteRoadmap,
} = require("../controllers/roadmapController");


router.post("/generate", createRoadmap);
router.post("/save", auth, saveRoadmap);
router.get("/my", auth, getRoadmaps);
router.put("/toggle", auth, toggleTopic);
router.delete("/:id", auth, deleteRoadmap);

module.exports = router;


