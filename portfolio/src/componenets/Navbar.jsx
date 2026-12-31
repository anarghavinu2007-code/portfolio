import{Link }from "react-router-dom";
function Navbar() {
    return(
        <div>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/">About</Link>
                <Link to="/">Education</Link>
                <Link to="/">Skill</Link>
                <Link to="/">Project</Link>
                <Link to="/">Contact</Link>
            </nav>
        </div>
    )
}
export default Navbar

