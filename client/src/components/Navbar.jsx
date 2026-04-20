import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">
        AI Navigator
      </h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>

        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/roadmap">Roadmap</Link>
            <Link to="/saved">Saved</Link>
            <Link to="/resume">Resume</Link>
            <Link to="/skill-gap">Skill Gap</Link>
            <button
  onClick={() => {
    localStorage.removeItem("user");
    window.location.href = "/";
  }}
  className="text-red-500"
>
  Logout
</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        
      </div>
    </nav>
  );
}

export default Navbar;