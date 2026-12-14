import React from "react";

function Summary() {
  return (
    <div className="px-3">
      {/* Greeting */}
      <div className="border-bottom pb-3 mb-4">
        <h4 className="fw-normal text-dark m-0">Hi, User!</h4>
      </div>

      {/* Equity Section */}
      <div className="border-bottom pb-4 mb-4">
        <p className="text-muted mb-3" style={{ fontSize: "15px" }}>
          <i className="fa-regular fa-clock me-2"></i> Equity
        </p>

        <div className="row align-items-center">
          <div className="col-md-5 border-end">
            <h2 className="fw-normal mb-1" style={{ color: "#424242" }}>
              3.74k
            </h2>
            <p className="text-muted m-0" style={{ fontSize: "12px" }}>
              Margin available
            </p>
          </div>

          <div className="col-md-7 ps-md-4 mt-3 mt-md-0" style={{ fontSize: "13px" }}>
            <p className="text-muted mb-2">
              Margins used <span className="text-dark fw-medium ms-2">0</span>
            </p>
            <p className="text-muted m-0">
              Opening balance <span className="text-dark fw-medium ms-2">3.74k</span>
            </p>
          </div>
        </div>
      </div>

      {/* Holdings Summary Section */}
      <div className="pb-4">
        <p className="text-muted mb-3" style={{ fontSize: "15px" }}>
          <i className="fa-solid fa-briefcase me-2"></i> Holdings (13)
        </p>

        <div className="row align-items-center">
          <div className="col-md-5 border-end">
            <h2 className="fw-normal text-success mb-1">
              1.55k <span style={{ fontSize: "13px" }}>+5.20%</span>
            </h2>
            <p className="text-muted m-0" style={{ fontSize: "12px" }}>
              P&L
            </p>
          </div>

          <div className="col-md-7 ps-md-4 mt-3 mt-md-0" style={{ fontSize: "13px" }}>
            <p className="text-muted mb-2">
              Current Value <span className="text-dark fw-medium ms-2">31.43k</span>
            </p>
            <p className="text-muted m-0">
              Investment <span className="text-dark fw-medium ms-2">29.88k</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summary;