import React from "react";

function RightSection({ imageURL, productName, productDescription, learnMore }) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col p-5 mt-5">
          <h3 className="mb-4" style={{ color: "#444" }}>
            {productName}
          </h3>
          <p style={{ fontSize: "1.005em", lineHeight: "1.7rem" }}>
            {productDescription}
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: "4rem",
            }}
            className="mt-4 mb-4"
          >
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Learn More <i className="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>
        </div>
        <div className="col-md-7 p-2 text-center">
          <img src={imageURL} ></img>
        </div>
      </div>
    </div>
  );
}

export default RightSection;
