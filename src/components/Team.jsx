const Team = () => {
  return (
    <div id="team" className="container py-5">
      <h2 className="text-center mb-4">Team Members</h2>
      <div className="row">
        <div className="col-md-4 mb-3">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
            alt="team1"
            className="t-img"
          />
          <h5 className="mt-2 mb-0">Walter White</h5>
          <small className="txt-green">CHIEF EXECUTIVE OFFICER</small>
          <p className="text-muted mt-1">
            Animi est delectus alias quam repellendus nihil nobis dolor.
          </p>
        </div>
        <div className="col-md-4 mb-3">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
            alt="team2"
            className="t-img"
          />
          <h5 className="mt-3 mb-0">Sarah Jhonson</h5>
          <small className="txt-green">PRODUCT MANAGER</small>
          <p className="text-muted mt-1">
            Aspernatur iste esse aliquam enim et corporis.
          </p>
        </div>
        <div className="col-md-4 mb-3">
          <img
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
            alt="team3"
            className="t-img"
          />
          <h5 className="mt-2 mb-0">William Anderson</h5>
          <small className="txt-green">CTO</small>
          <p className="text-muted mt-1">
            Ut enim possimus nihil cupiditate beatae. Veniam facere.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;
