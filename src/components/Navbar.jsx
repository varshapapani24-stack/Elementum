import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Elementum</div>

      <div className="nav-links">
        <span>Home</span>
        <span>Studio</span>
        <span>Services</span>
        <span>Contact</span>
        <span>FAQ's</span>
      </div>

      <div className="menu">☰</div>
    </nav>
  );
}

export default Navbar;