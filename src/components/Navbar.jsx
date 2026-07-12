
import "../styles/Navbar.css";

import { Menu, X } from "lucide-react";

export default function Navbar(props) {
  return(
    <>
    <nav className="navbar d-flex justify-content-between
         align-items-center shadow-sm px-2 ">
           <div className="nav-right">
        <h1 className="header">PRO TEAM PROJECT MANAGER DASHBOARD</h1>
    </div> 
      
      <div className="nav-left flex items-center gap-4 p-6 m-4 relative top-0.5">

      <button onClick={() => props.setIsOpen(!props.isOpen)} 
         className="h-6 w-6 flex items-center justify-center d-lg-none border-0 bg-transparent p-0">
         {props.isOpen ? <X /> : <Menu />}
      </button>

        </div>
    </nav>
  </>)
};