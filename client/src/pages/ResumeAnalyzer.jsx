import { useState } from "react";
import API from "../services/api";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("resume", file);

    const { data } = await API.post("/api/resume/analyze", formData);

    setResult(data);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Resume Analyzer</h1>

      <form onSubmit={handleSubmit} className="mt-4">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="bg-blue-500 text-white px-4 py-2 ml-2">
          Analyze
        </button>
      </form>

      {result && (
        <div className="mt-6">
          <h2 className="text-xl font-bold">Score: {result.score}</h2>

          <h3 className="mt-3 font-semibold">Strengths</h3>
          <ul>
            {result.strengths.map((s, i) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>

          <h3 className="mt-3 font-semibold">Missing Skills</h3>
          <ul>
            {result.missing_skills.map((s, i) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>

          <h3 className="mt-3 font-semibold">Suggestions</h3>
          <ul>
            {result.suggestions.map((s, i) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ResumeAnalyzer;