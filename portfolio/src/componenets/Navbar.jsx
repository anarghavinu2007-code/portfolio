import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <div>
            <nav className="navbar">
                <h2 className="logo">My Portfolio</h2>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/About">About</Link>
                    <Link to="/Education">Education</Link>
                    <Link to="/Skill">Skill</Link>
                    <Link to="/Project">Project</Link>
                    <Link to="/Contact">Contact</Link>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;
