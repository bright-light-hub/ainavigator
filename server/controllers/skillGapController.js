const Groq = require("groq-sdk");
const pdfParse = require("pdf-parse/lib/pdf-parse");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.analyzeSkillGap = async (req, res) => {
  try {
    const { role } = req.body;
    const pdfBuffer = req.file.buffer;

    const data = await pdfParse(pdfBuffer);
    const text = data.text;

    const prompt = `
You are an expert career advisor.

Candidate Resume:
${text}

Target Role:
${role}

Return STRICT JSON:

{
  "current_skills": [],
  "missing_skills": [],
  "recommended_topics": [],
  "projects": []
}
`;

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [{ role: "user", content: prompt }],
    });

    const raw = response.choices[0].message.content;

    const cleaned = raw.replace(/```json|```/g, "").trim();

    const parsed = JSON.parse(cleaned);

    res.json(parsed);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};