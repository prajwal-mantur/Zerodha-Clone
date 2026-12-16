
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
function Login() {
  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");
  const[error, setError] = useState("");

  const navigate = useNavigate();


  const handleSubmit = async(e)=>{
    e.preventDefault();
    setError("");
    try{
    const res = await axios.post("http://localhost:3002/login", {
      email,
      password
    });
    if(res.data.token) {
      localStorage.setItem('token', res.data.token);
      setEmail("");
      setPassword("");
      window.location.href="/";
    }
  }catch(error){ 
    console.error("Login Error", error);
    const errMsg = error.response?.data?.message || error.message || "Login Failed. Please Try Again";
    setError(errMsg);
  }
    
  }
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
                <label htmlFor="exampleInputEmail1">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />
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
                  Login
                </button>
                <small className="form-text text-muted d-block mt-2">
                  Dont have an Account?{" "}
                  <Link to="/signup" style={{ textDecoration: "none" }}>
                    Signup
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

export default Login;
