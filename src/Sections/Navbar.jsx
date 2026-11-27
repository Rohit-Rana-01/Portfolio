import "../style/Navbar.css"
function Navbar(){
    return(
        <nav className="navbody">
            <div className="logo">
                <a href="#home">Rohit Rana</a>
            </div>
            <div className="links">
                <a href="#home">Home</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}
export default Navbar;
