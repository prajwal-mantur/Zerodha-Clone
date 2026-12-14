import React, { useState } from "react";
import { supportCategories, notices, quickLinks } from "./supportData";

function SupportBody() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="container my-5">
      <div className="row g-5">
        {/* LEFT COLUMN: Expandable Accordions */}
        <div className="col-md-8">
          {supportCategories.map((category, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="border rounded mb-4 bg-white">
                {/* Accordion Header */}
                <div
                  onClick={() => toggleAccordion(idx)}
                  className="d-flex justify-content-between align-items-center pe-4"
                  style={{ cursor: "pointer" }}
                >
                  <div className="d-flex align-items-center">
                    {/* Left Icon Box */}
                    <div
                      className="d-flex justify-content-center align-items-center me-3"
                      style={{
                        width: "56px",
                        height: "56px",
                        backgroundColor: "#f2f6fc",
                        color: "#387ed1",
                      }}
                    >
                      <i className={`${category.icon} fs-5`}></i>
                    </div>
                    <h6 className="m-0 fw-medium" style={{ color: "#424242" }}>
                      {category.title}
                    </h6>
                  </div>

                  {/* Right Chevron Arrow */}
                  <i
                    className={`fa-solid ${
                      isOpen ? "fa-chevron-up" : "fa-chevron-down"
                    }`}
                    style={{ color: "#387ed1" }}
                  ></i>
                </div>

                {/* Accordion Body (Only renders when isOpen is true) */}
                {isOpen && (
                  <div className="border-top py-3 px-4">
                    <ul className="mb-0 ps-4">
                      {category.links.map((linkText, linkIdx) => (
                        <li
                          key={linkIdx}
                          className="mb-3"
                          style={{ color: "#387ed1" }}
                        >
                          <a
                            href="#"
                            className="text-decoration-none"
                            style={{ color: "#387ed1", fontSize: "15px" }}
                          >
                            {linkText}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Notice Banner & Quick Links */}
        <div className="col-md-4">
          {/* Orange Notice Box */}
          <div
            className="p-3 mb-4"
            style={{
              backgroundColor: "#fdf3e7",
              borderLeft: "5px solid #ff9100",
            }}
          >
            <ul className="mb-0 ps-3">
              {notices.map((notice, idx) => (
                <li key={idx} className="mb-2" style={{ color: "#387ed1" }}>
                  <a
                    href="#"
                    style={{ color: "#387ed1", fontSize: "15px" }}
                  >
                    {notice}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Box */}
          <div className="border rounded bg-white">
            <div
              className="px-3 py-3 border-bottom fw-medium"
              style={{ backgroundColor: "#f6f6f6", color: "#424242" }}
            >
              Quick links
            </div>
            <ul className="list-group list-group-flush">
              {quickLinks.map((item, idx) => (
                <li key={idx} className="list-group-item py-3 px-3">
                  <a
                    href="#"
                    className="text-decoration-none"
                    style={{ color: "#387ed1", fontSize: "15px" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SupportBody;