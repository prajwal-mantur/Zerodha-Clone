import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-7 p-2 text-center">
          <img src={imageURL} className="img-fluid p-3"></img>
        </div>

        <div className="col-md-5 p-5">
          <h3 className="mb-4" style={{color:"#444"}}>{productName}  </h3>
          <p style={{fontSize:"1.005em", lineHeight:"1.7rem"}}>{productDescription}</p>

          <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "4rem" }} className="mt-4 mb-4">
            <a href={tryDemo} style={{ textDecoration: "none" }}>
                Try Demo <i className="fa-solid fa-arrow-right-long"></i>
            </a>

            <a href={learnMore} style={{ textDecoration: "none" }}>
                Learn More <i className="fa-solid fa-arrow-right-long"></i>
            </a>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "2rem" }}>
            <a href={googlePlay} style={{ textDecoration: "none" }}>
                <img src="media/images/googlePlayBadge.svg" alt="Get it on Google Play" />
            </a>

            <a href={appStore} style={{ textDecoration: "none" }}>
                <img src="media/images/appStoreBadge.svg" alt="Download on the App Store" />
            </a>
            </div>

        </div>
      </div>
    </div>
  );
}

export default LeftSection;
