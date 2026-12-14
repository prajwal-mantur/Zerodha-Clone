export const chargesData = {
  Equity: {
    headers: [
      "",
      "Equity delivery",
      "Equity intraday",
      "F&O - Futures",
      "F&O - Options",
    ],
    rows: [
      [
        "Brokerage",
        "Zero Brokerage",
        "0.03% or Rs. 20/executed order whichever is lower",
        "0.03% or Rs. 20/executed order whichever is lower",
        "Flat Rs. 20 per executed order",
      ],
      [
        "STT/CTT",
        "0.1% on buy & sell",
        "0.025% on the sell side",
        "0.05% on the sell side",
        [
          "0.15% of the intrinsic value on options that are bought and exercised",
          "0.15% on sell side (on premium)",
        ],
      ],
      [
        "Transaction charges",
        ["NSE: 0.00307%", "BSE: 0.00375%"],
        ["NSE: 0.00307%", "BSE: 0.00375%"],
        ["NSE: 0.00183%", "BSE: 0"],
        ["NSE: 0.03553% (on premium)", "BSE: 0.0325% (on premium)"],
      ],
      [
        "GST",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
      ],
      [
        "SEBI charges",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
        "₹10 / crore",
      ],
      [
        "Stamp charges",
        "0.015% or ₹1500 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
        "0.002% or ₹200 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
      ],
    ],
  },

  Currency: {
    headers: ["", "Currency futures", "Currency options"],
    rows: [
      [
        "Brokerage",
        "0.03% or ₹ 20/executed order whichever is lower",
        "₹ 20/executed order",
      ],
      ["STT/CTT", "No STT", "No STT"],
      [
        "Transaction charges",
        ["NSE: 0.00035%", "BSE: 0.00045%"],
        ["NSE: 0.0311%", "BSE: 0.001%"],
      ],
      [
        "GST",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
      ],
      ["SEBI charges", "₹10 / crore", "₹10 / crore"],
      [
        "Stamp charges",
        "0.0001% or ₹10 / crore on buy side",
        "0.0001% or ₹10 / crore on buy side",
      ],
    ],
  },

  Commodity: {
    headers: ["", "Commodity futures", "Commodity options"],
    rows: [
      [
        "Brokerage",
        "0.03% or Rs. 20/executed order whichever is lower",
        "₹ 20/executed order",
      ],
      [
        "STT/CTT",
        "0.01% on sell side (Non-Agri)",
        "0.05% on sell side",
      ],
      [
        "Transaction charges",
        ["MCX: 0.0021%", "NSE: 0.0001%"],
        ["MCX: 0.0418%", "NSE: 0.001%"],
      ],
      [
        "GST",
        "18% on (brokerage + SEBI charges + transaction charges)",
        "18% on (brokerage + SEBI charges + transaction charges)",
      ],
      [
        "SEBI charges",
        ["Agri: ₹1 / crore", "Non-agri: ₹10 / crore"],
        "₹10 / crore",
      ],
      [
        "Stamp charges",
        "0.002% or ₹200 / crore on buy side",
        "0.003% or ₹300 / crore on buy side",
      ],
    ],
  },

  "US Equity": {
    headers: ["", "US Equity"],
    rows: [
      ["Brokerage", "0.10% (Min $0.01, Max $10 on Buy/Sell)"],
      [
        "Transaction charges",
        [
          "SEC Fees: 0.00206% on sell trade value",
          "FINRA fee: $0.000195 per share (max $9.79) on sell quantity*",
          "IFSCA Turnover Fee: 0.005% on trade value (Buy & Sell)",
        ],
      ],
      ["GST", "18% on brokerage amount"],
    ],
  },
};