const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

exports.generateRoadmap = async (data) => {
    const { skill, level, goal, time } = data;

   const prompt = `
Generate a detailed learning roadmap for ${skill}.

STRICT RULES:
- Return ONLY valid JSON
- No markdown, no explanations

Each topic must include:
- topic name
- estimated duration

Format:

{
  "beginner": [
    { "topic": "", "duration": "" }
  ],
  "intermediate": [
    { "topic": "", "duration": "" }
  ],
  "advanced": [
    { "topic": "", "duration": "" }
  ],
  "tools": [],
  "projects": [],
  "resources": []
}

User:
Level: ${level}
Goal: ${goal}
Time: ${time} hours/week
`;


    // const prompt = `
    //     Generate a detailed learning roadmap for ${skill}.

    //     STRICT RULES:
    //     - Return ONLY valid JSON
    //     - Do NOT use markdown
    //     - Do NOT add explanations
    //     - Do NOT wrap in backticks

    //     Format:
    //     {
    //     "beginner": [],
    //     "intermediate": [],
    //     "advanced": [],
    //     "tools": [],
    //     "projects": [],
    //     "resources": []
    //     }

    //     User:
    //     Level: ${level}
    //     Goal: ${goal}
    //     Time: ${time} hours
    //     `;

    const response = await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0].message.content;
};