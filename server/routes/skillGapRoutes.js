const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { analyzeSkillGap } = require("../controllers/skillGapController");

router.post("/analyze", upload.single("resume"), analyzeSkillGap);

module.exports = router;