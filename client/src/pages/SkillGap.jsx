import { useState } from "react";
import API from "../services/api";

function SkillGap() {
  const [file, setFile] = useState(null);
  const [role, setRole] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("role", role);

    const { data } = await API.post("/api/skill-gap/analyze", formData);

    setResult(data);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Skill Gap Analysis</h1>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <input
          type="text"
          placeholder="Target Role"
          className="border p-2 w-full"
          onChange={(e) => setRole(e.target.value)}
        />

        <button className="bg-blue-500 text-white px-4 py-2">
          Analyze
        </button>
      </form>

      {result && (
        <div className="mt-6">
          <h2 className="font-bold">Current Skills</h2>
          <ul>{result.current_skills.map((s, i) => <li key={i}>• {s}</li>)}</ul>

          <h2 className="font-bold mt-3">Missing Skills</h2>
          <ul>{result.missing_skills.map((s, i) => <li key={i}>• {s}</li>)}</ul>

          <h2 className="font-bold mt-3">Recommended Topics</h2>
          <ul>{result.recommended_topics.map((s, i) => <li key={i}>• {s}</li>)}</ul>

          <h2 className="font-bold mt-3">Projects</h2>
          <ul>{result.projects.map((s, i) => <li key={i}>• {s}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export default SkillGap;