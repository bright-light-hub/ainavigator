import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="text-center p-10">

      {/* HERO */}
      <motion.h1
        className="text-4xl font-bold text-blue-600"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        AI Career Navigator
      </motion.h1>

      <p className="mt-4 text-gray-600">
        Your AI Powered Learning Companion
      </p>

      <button
        onClick={() => navigate("/roadmap")}
        className="mt-6 bg-blue-500 text-white px-6 py-3 rounded"
      >
        Generate Your Roadmap
      </button>

      {/* FEATURES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

        <div className="p-4 shadow rounded">
          <h3 className="font-bold">AI Roadmaps</h3>
          <p>Personalized learning paths</p>
        </div>

        <div className="p-4 shadow rounded">
          <h3 className="font-bold">Resume Analyzer</h3>
          <p>Improve your resume instantly</p>
        </div>

        <div className="p-4 shadow rounded">
          <h3 className="font-bold">Skill Gap</h3>
          <p>Find missing skills for jobs</p>
        </div>

      </div>

    </div>
  );
}

export default Landing;