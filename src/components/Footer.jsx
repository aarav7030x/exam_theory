const Footer = () => {
  return (
    <div className="footer text-center py-5">
      <div className="container">
        <img src="/img/hero-logo.png" alt="logo" width="55" className="mb-2" />
        <h3>Night</h3>
        <p className="text-secondary">
          Et aut eum quis fuga eos sunt ipsa nihil.
        </p>
        <div className="f-box my-3">
          <input type="email" placeholder="Enter email" />
          <button type="button" className="btn btn1 rounded-pill">
            Subscribe
          </button>
        </div>
        <div className="my-3">
          <a href="#hero" className="s-ic">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="#hero" className="s-ic">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="#hero" className="s-ic">
            <i className="bi bi-instagram"></i>
          </a>
          <a href="#hero" className="s-ic">
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
        <p className="text-secondary mt-3 mb-0">
          &copy; Copyright Night. All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;

