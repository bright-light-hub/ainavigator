import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) navigate("/login");
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        Welcome, {user?.name} 👋
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <Link to="/roadmap" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">AI Roadmap</h2>
          <p className="text-gray-500 mt-2">Generate your learning path</p>
        </Link>

        <Link to="/saved" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">Saved Roadmaps</h2>
          <p className="text-gray-500 mt-2">Track your progress</p>
        </Link>

        <Link to="/resume" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">Resume Analyzer</h2>
          <p className="text-gray-500 mt-2">Improve your resume</p>
        </Link>

        <Link to="/skill-gap" className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">Skill Gap</h2>
          <p className="text-gray-500 mt-2">Find missing skills</p>
        </Link>

      </div>
    </div>
  );
}

export default Dashboard;