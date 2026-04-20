const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema({
  topic: String,
  duration: String,
  completed: { type: Boolean, default: false },
});

const roadmapSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    skill: String,
    level: String,
    roadmap: {
      beginner: [topicSchema],
      intermediate: [topicSchema],
      advanced: [topicSchema],
    },
    tools: [String],
    projects: [String],
    resources: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Roadmap", roadmapSchema);