const Header = () => {
  return (
    <nav className="navbar bg-white border-bottom">
      <div className="container">
        <a className="navbar-brand" href="#hero">
          <img src="/img/logo.png" alt="logo" height="32" />
        </a>
        <div className="d-flex gap-3">
          <a className="nav-link txt-green" href="#hero">
            Home
          </a>
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link" href="#services">
            Services
          </a>
          <a className="nav-link" href="#team">
            Team
          </a>
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Header;
