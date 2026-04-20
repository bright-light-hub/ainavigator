const pdfParse = require("pdf-parse");
// const pdfParse = require("pdf-parse/lib/pdf-parse");
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.analyzeResume = async (req, res) => {
  try {
    const pdfBuffer = req.file.buffer;

    // Extract text
    const data = await pdfParse(pdfBuffer);
    const text = data.text;

    // AI Prompt
    const prompt = `
Analyze the following resume:

${text}

Return STRICT JSON:

{
  "score": "",
  "strengths": [],
  "missing_skills": [],
  "suggestions": []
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