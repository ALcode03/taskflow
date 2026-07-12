
import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

export default function Sidebar(props) {
  return (
    <div className={`links sidebar d-flex flex-row justify-content-between align-items-center gap-2 p-4 w-100 ${props.isOpen ? "sidebar-open" : ""}`}>
      
      <Link className="mb-2"  to="/">
            Dashboard
      </Link>

      <Link className="mb-2" to="/projects">
            Projects
      </Link>

      <Link className="mb-2" to="/tasks">
            Tasks
      </Link>

      <Link className="mb-2" to="/team">
            Team
      </Link>

      <Link className="mb-2"  to="/about">
           About
      </Link>

    </div>
  );
}






