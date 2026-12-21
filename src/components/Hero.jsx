const Hero = () => {
  return (
    <div id="hero" className="hero text-center">
      <div className="container">
        <img src="/img/hero-logo.png" alt="logo" width="80" className="mb-3" />
        <h1>Welcome To Knight Studios</h1>
        <p className="text-secondary">
          WE ARE TEAM OF TALENTED DESIGNERS MAKING WEBSITES WITH BOOTSTRAP
        </p>
        <a href="#about" className="btn btn1 mt-2">
          Get Started
        </a>
      </div>
    </div>
  );
};

export default Hero;
