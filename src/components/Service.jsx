const Service = () => {
  return (
    <div id="services" className="container py-4">
      <h2 className="text-center">SERVICES</h2>
      <p className="text-center text-muted mb-4">
        Magnam dolores commodi suscipit eius consequatur
      </p>
      <div className="row">
        <div className="col-md-6">
          <div className="d-flex mb-3">
            <i className="bi bi-briefcase ic me-3"></i>
            <div>
              <h5>Est labore ad</h5>
              <p className="text-muted">
                Consequuntur sunt aut quasi enim aliquam.
              </p>
            </div>
          </div>
          <div className="d-flex mb-3">
            <i className="bi bi-box ic me-3"></i>
            <div>
              <h5>Harum esse qui</h5>
              <p className="text-muted">
                Excepteur sint occaecat cupidatat non proident.
              </p>
            </div>
          </div>
          <div className="d-flex mb-2">
            <i className="bi bi-images ic me-3"></i>
            <div>
              <h5>Aut occaecati</h5>
              <p className="text-muted">
                Aut suscipit aut cum nemo deleniti aut omnis.
              </p>
            </div>
          </div>
          <div className="d-flex">
            <i className="bi bi-shield ic me-3"></i>
            <div>
              <h5>Beatae veritatis</h5>
              <p className="text-muted">
                Expedita veritatis consequuntur nihil tempore.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
            alt="desk"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  );
};

export default Service;
