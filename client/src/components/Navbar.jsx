function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                Learning Tracker
            </div>

            <div className="nav-links">
                <a href="#dashboard">Dashboard</a>
                <a href="#activities">Activities</a>
                <a href="#learners">Learners</a>
            </div>
        </nav>
    );
}

export default Navbar;