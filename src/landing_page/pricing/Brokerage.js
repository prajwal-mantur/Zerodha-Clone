import React, { useState } from "react";
import { chargesData } from "./chargesData";

function Brokerage() {
  const [activeTab, setActiveTab] = useState("Equity");
  const currentData = chargesData[activeTab];

  return (
    <div className="container py-5">
      {/* Tab Button */}

      <div className="d-flex flex-wrap gap-4 border-bottom mb-4">
        {Object.keys(chargesData).map((tabName) => {
          return (
            <button
              key={tabName}
              onClick={() => setActiveTab(tabName)}
              className="btn border-top-0 border-start-0 border-end-0 rounded-0 pb-3 fs-4 fw-medium shadow-none"
              style={{
                color: activeTab === tabName ? "#424242" : "#387ed1",
                borderBottom:
                  activeTab === tabName
                    ? "2px solid #387ed1"
                    : "2px solid transparent",
              }}
            >
              {" "}
              {tabName}
            </button>
          );
        })}
      </div>

      {/* Table */}

      <div className="table-responsive">
        <table
          className="table table-bordered align-middle"
          style={{ fontSize: "14px", color: "#424242" }}
        >
          <thead>
            <tr>
              {currentData.headers.map((header, idx) => (
                <th key={idx} className="py-3 px-3 fw-medium text-dark">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.rows.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    style={{
                      backgroundColor: rowIdx % 2 === 1 ? "#fbfbfb" : "#ffffff",
                    }}
                    className={`py-3 px-3 ${cellIdx === 0 ? "text-muted fw-medium" : ""}`}
                  >
                    {/* Check if the cell has multiple lines (Array) or single line (String) */}
                    {Array.isArray(cell) ? (
                      <ul className="mb-0 ps-3">
                        {cell.map((line, lineIdx) => (
                          <li key={lineIdx} className="mb-1">
                            {line}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="row mt-4 mb-4">
        <p
          className="text-center"
          style={{ fontWeight: "400", fontSize: "20px" }}
        >
          <a style={{ color: "#387ed1", textDecoration: "none" }} href="">
            Calculate your costs upfront
          </a>{" "}
          using our brokerage calculator
        </p>
      </div>

      <div className="row mt-5">
        <h4>Charges for account opening</h4>
      </div>


      <div className="table-responsive mt-4" style={{fontWeight:400}}>
        <table
          className="table table-bordered align-middle"
          style={{ fontSize: "14px", color: "#424242" }}
        >
          <thead>
            <tr>
              <th className="py-3 px-3 fw-medium text-dark">Type of account</th>
              <th className="py-3 px-3 fw-medium text-dark">Charges</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                style={{
                  backgroundColor: "#ffffff",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                Individual account
              </td>

              <td
                style={{
                  backgroundColor: "#ffffff",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                <span
                  className="badge text-uppercase fw-semibold px-2 py-1"
                  style={{
                    backgroundColor: "#4caf50",
                    fontSize: "11px",
                    letterSpacing: "0.5px",
                    borderRadius: "3px",
                  }}
                >
                  Free
                </span>
              </td>
            </tr>

            <tr>
              <td
                style={{
                  backgroundColor: "#fbfbfb",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                Minor account
              </td>

              <td
                style={{
                  backgroundColor: "#fbfbfb",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                <span
                  className="badge text-uppercase fw-semibold px-2 py-1"
                  style={{
                    backgroundColor: "#4caf50",
                    fontSize: "11px",
                    letterSpacing: "0.5px",
                    borderRadius: "3px",
                  }}
                >
                  Free
                </span>
              </td>
            </tr>

            <tr>
              <td
                style={{
                  backgroundColor: "#ffffff",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                NRI account
              </td>

              <td
                style={{
                  backgroundColor: "#ffffff",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                ₹ 500
              </td>
            </tr>

            <tr>
              <td
                style={{
                  backgroundColor: "#fbfbfb",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                HUF account
              </td>

              <td
                style={{
                  backgroundColor: "#fbfbfb",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                <span
                  className="badge text-uppercase fw-semibold px-2 py-1"
                  style={{
                    backgroundColor: "#4caf50",
                    fontSize: "11px",
                    letterSpacing: "0.5px",
                    borderRadius: "3px",
                  }}
                >
                  Free
                </span> <span>(online) / ₹ 500 (offline)</span>
              </td>
            </tr>

            <tr>
              <td
                style={{
                  backgroundColor: "#ffffff",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                Partnership, LLP, and Corporate accounts (offline only)
              </td>

              <td
                style={{
                  backgroundColor: "#ffffff",
                }}
                className="py-3 px-3 cellIdx text-muted fw-medium"
              >
                ₹ 500
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Brokerage;
