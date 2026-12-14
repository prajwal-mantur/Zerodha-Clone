import React from "react";

function Hero() {
  return (
    <>
    <div
      className="container-fluid py-5 border-bottom mb-5"
      style={{ backgroundColor: "#f6f6f6" }}
    >
      <div className="container">
        <div className=" d-flex justify-content-between align-items-center">
          <h1 className="text-left fs-2" style={{ color: "#424242" }}>
            Support Portal
          </h1>
          <button className="p-2 btn btn-primary fs-6 py-2 px-4 text-left">
            My Tickets
          </button>
        </div>

        <div className="d-flex align-items-center bg-white border rounded px-3 mt-4 mb-3 shadow-sm">
          <i className="fa-solid fa-magnifying-glass text-muted me-3"></i>
          <input
            type="text"
            className="form-control border-0 shadow-none fs-6 py-3 px-0"
            placeholder="Eg: How do I open my account, How do I activate F&O..."
            aria-label="Search support topics"
          />
        </div>
      </div>
    </div>

    <div className="container">
        
    </div>
    </>
  );
}

export default Hero;
