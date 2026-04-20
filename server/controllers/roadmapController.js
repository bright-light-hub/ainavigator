const { generateRoadmap } = require("../services/aiService");
const Roadmap = require("../models/Roadmap");

const cleanAIResponse = (text) => {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
};

exports.createRoadmap = async (req, res) => {
  try {
    const result = await generateRoadmap(req.body);

    // ✅ Clean response
    const cleaned = cleanAIResponse(result);

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (error) {
      return res.status(500).json({
        message: "AI response parsing failed",
        raw: result,
      });
    }

    res.json(parsed);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// --------------------------------------------------------------



// SAVE
exports.saveRoadmap = async (req, res) => {
  try {
    const data = req.body;

    const roadmap = await Roadmap.create({
      user: req.user,
      skill: data.skill,
      level: data.level,
      roadmap: data.roadmap,
      tools: data.tools,
      projects: data.projects,
      resources: data.resources,
    });

    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET USER ROADMAPS
exports.getRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ user: req.user });
    res.json(roadmaps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// TOGGLE TOPIC COMPLETION
exports.toggleTopic = async (req, res) => {
  try {
    const { roadmapId, section, topicIndex } = req.body;

    const roadmap = await Roadmap.findById(roadmapId);

    const topic = roadmap.roadmap[section][topicIndex];

    topic.completed = !topic.completed;

    await roadmap.save();

    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// DELETE ROADMAP
exports.deleteRoadmap = async (req, res) => {
  try {
    const { id } = req.params;

    await Roadmap.findByIdAndDelete(id);

    res.json({ message: "Roadmap deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};









// previous code ---- parsing is not working 

// exports.createRoadmap = async (req, res) => {
//   try {
//     const result = await generateRoadmap(req.body);

//     // Convert string → JSON safely
//     let parsed;
//     try {
//       parsed = JSON.parse(result);
//     } catch {
//       return res.status(500).json({
//         message: "AI response parsing failed",
//         raw: result,
//       });
//     }

//     res.json(parsed);

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };











