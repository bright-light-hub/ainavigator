import { useState } from "react";
import API from "../services/api";

function Roadmap() {
  const [form, setForm] = useState({
    skill: "",
    level: "Beginner",
    goal: "",
    time: "",
  });

  const [roadmap, setRoadmap] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { data } = await API.post("/api/roadmap/generate", form);
    setRoadmap(data);
  };

  
const getVisibleSections = () => {
  if (!roadmap) return [];

  if (form.level === "Beginner") {
    return { beginner: roadmap.beginner };
  }

  if (form.level === "Intermediate") {
    return {
      beginner: roadmap.beginner,
      intermediate: roadmap.intermediate,
    };
  }

  return roadmap; // Advanced → show all
};

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Generate Roadmap</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input placeholder="Skill" className="border p-2 w-full"
          onChange={(e) => setForm({...form, skill: e.target.value})} />

        <select className="border p-2 w-full"
          onChange={(e) => setForm({...form, level: e.target.value})}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <input placeholder="Goal" className="border p-2 w-full"
          onChange={(e) => setForm({...form, goal: e.target.value})} />

        <input placeholder="Hours per week" className="border p-2 w-full"
          onChange={(e) => setForm({...form, time: e.target.value})} />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Generate
        </button>
      </form>

      {roadmap && (
        <div className="mt-6">
          <h2 className="text-xl font-bold">Roadmap</h2>
          

          {Object.entries(getVisibleSections()).map(([key, items]) => (
            <div key={key} className="mt-3">
              <h3 className="font-semibold capitalize text-lg text-blue-600">{key}</h3>
              {/* <ul className="list-disc ml-6">
                {items.map((item, i) => (
                //   <li key={i}>{item}</li>
                <li key={i}>
                    <span className="font-medium">{item.topic}</span>
                    <span className="text-sm text-gray-500 ml-2">
                        ({item.duration})
                    </span>
                </li>
                ))}
              </ul> */}
              <ul className="list-disc ml-6">
                {items.map((item, i) => (
                    <li key={i}>
                    {typeof item === "object" ? (
                        <>
                        <span className="font-medium">{item.topic}</span>
                        <span className="text-sm text-gray-500 ml-2">
                            ({item.duration})
                        </span>
                        </>
                    ) : (
                        item
                    )}
                    </li>
                ))}
                </ul>
            </div>
          ))}
          <button
  onClick={async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    await API.post(
      "/api/roadmap/save",
      {
        skill: form.skill,
        level: form.level,
        roadmap: roadmap,
        tools: roadmap.tools,
        projects: roadmap.projects,
        resources: roadmap.resources,
      },
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    alert("Roadmap Saved ✅");
  }}
  className="bg-green-500 text-white px-4 py-2 mt-4 rounded"
>
  Save Roadmap
</button>
        </div>
      )}
    </div>
  );
}

export default Roadmap;









