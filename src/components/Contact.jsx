const Contact = () => {
  return (
    <div id="contact" className="bg-light py-5">
      <div className="container">
        <h2 className="text-center">CONTACT</h2>
        <p className="text-center text-muted mb-4">
          Magnam dolores commodi suscipit eius consequatur
        </p>
        <div className="row">
          <div className="col-md-4 bg-white p-3 mb-3">
            <div className="d-flex mb-3">
              <i className="bi bi-geo-alt c-ic me-3"></i>
              <div>
                <b>Location:</b>
                <br />
                <small>A108 Adam Street, New York</small>
              </div>
            </div>
            <div className="d-flex mb-3">
              <i className="bi bi-envelope c-ic me-3"></i>
              <div>
                <b>Email:</b>
                <br />
                <small>info@example.com</small>
              </div>
            </div>
            <div className="d-flex">
              <i className="bi bi-phone c-ic me-3"></i>
              <div>
                <b>Call:</b>
                <br />
                <small>+1 5589 55488 55</small>
              </div>
            </div>
          </div>
          <div className="col-md-8 bg-white p-3">
            <div className="row">
              <div className="col-md-6 mb-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                />
              </div>
              <div className="col-md-6 mb-2">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                />
              </div>
              <div className="col-12 mb-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Subject"
                />
              </div>
              <div className="col-12 mb-3">
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Message"
                ></textarea>
              </div>
              <div className="col-12 text-center">
                <button type="button" className="btn btn1">
                  Send message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
