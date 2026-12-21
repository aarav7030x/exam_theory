const About = () => {
  return (
    <div id="about" className="container py-5">
      <h2 className="text-center">ABOUT US</h2>
      <p className="text-center text-muted mb-4">
        Magnam dolores commodi suscipit eius consequatur
      </p>
      <div className="row">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
            alt="about"
            className="img-fluid border p-1"
          />
        </div>
        <div className="col-md-6 mt-3">
          <h4>Voluptatem dignissimos provident quasi</h4>
          <p className="text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.
          </p>
          <p>
            <i className="bi bi-check2-all txt-green me-2"></i>Ullamco laboris
            nisi ut aliquip ex ea commodo.
          </p>
          <p>
            <i className="bi bi-check2-all txt-green me-2"></i>Duis aute irure
            dolor in reprehenderit in voluptate.
          </p>
          <p>
            <i className="bi bi-check2-all txt-green me-2"></i>Ullamco laboris
            nisi ut aliquip ex ea commodo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
