import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <div>
            <nav className="navbar">
                <h2 className="logo">My Portfolio</h2>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/education">Education</Link>
                    <Link to="/skill">Skill</Link>
                    <Link to="/project">Project</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </nav>
        </div>
    );
}

export default Navbar;
