import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const account = () => {
    navigate("/profile");
  };
  return (
    <>
      <div className="main">
        <div className="login-mobile-screen">
          <h1 className="heading">
            Signin to your
            <br />
            PopX account
          </h1>
          <p>
            <b>
              Lorem ipsum dolor sit amet,
              <br />
              consectetur adipiscing elit,
            </b>
          </p>

          <div className="input-group">
            <input type="text" placeholder="Enter email address" />
            <label>
              <b>Email Address</b>
            </label>
          </div>
          <div className="input-group">
            <input type="text" placeholder="Enter password"/>
            <label>
              <b>Password</b>
            </label>
          </div>
          <button className="btn" onClick={account}>
            <b>Login</b>
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;
