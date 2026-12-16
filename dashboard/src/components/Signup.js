import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Login from "./Login";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const[error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:3002/signup", {
        email,
        username,
        password,
      });
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        setEmail("");
        setPassword("");
        setUsername("");
        window.location.href = "/";
      }
    } catch (error) {
      console.error(
        "Signup failed:",
        error.response?.data?.message || error.message,
      );
      const errMsg = error.response?.data?.message || error.message || "Signup Failed, try again"
      setError(errMsg);
    }
  };

  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            {
              error && (
                <div className="alert alert-danger py-2" role="alert">{error}</div>
              )
            }
            <form onSubmit={handleSubmit} className="">
              <div className="form-group mb-3">
                <label htmlFor="exampleInputEmail1">Username</label>
                <input
                  type="username"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="exampleInputEmail1">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />
                <small id="emailHelp" className="form-text text-muted">
                  We'll never share your email with anyone else.
                </small>
              </div>
              <div className="form-group mb-3">
                <label htmlFor="exampleInputPassword1">Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="exampleInputPassword1"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
              </div>
              <div className="text-center mt-3">
                <button type="submit" className="btn btn-primary px-4">
                  Signup
                </button>
                <small className="form-text text-muted d-block mt-2">
                  Already have an account?{" "}
                  <Link to="/login" style={{ textDecoration: "none" }}>
                    Login
                  </Link>
                </small>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
