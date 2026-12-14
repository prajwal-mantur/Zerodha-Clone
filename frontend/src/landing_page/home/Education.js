import React from "react";
function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src="media/images/education.svg" style={{ width: "80%" }}></img>
        </div>
        <div className="col-6 ">
          <h1 className="fs-4 mb-4">Free and open market education</h1>

          <p className="lh-lg mt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a href="" style={{ textDecoration: "none" }}>
            Versity<i class="fa-solid fa-arrow-right-long"></i>
          </a>

          <p className="lh-lg mt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a href="" style={{ textDecoration: "none" }}>
            TradingQ&A <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
