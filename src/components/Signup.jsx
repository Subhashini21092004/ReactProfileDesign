import React from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();
  const account = () => {
    navigate("/profile");
  };
  return (
    <div className="main">
      <div className="signup-mobile-screen">
        <h1 className="heading">
          Create your
          <br />
          PopX account
        </h1>
        <div className="input-group mt-10">
          <input type="text" placeholder="Marry Doe"/>
          <label>
            <b>
              Full Name<span style={{ color: "red" }}>*</span>
            </b>
          </label>
        </div>
        <div className="input-group mt-4">
          <input type="text" placeholder="Marry Doe" />
          <label>
            <b>
              Phone Number<span style={{ color: "red" }}>*</span>
            </b>
          </label>
        </div>
        <div className="input-group mt-4">
          <input type="text" placeholder="Marry Doe"/>
          <label>
            <b>
              Email address<span style={{ color: "red" }}>*</span>
            </b>
          </label>
        </div>
        <div className="input-group mt-4">
          <input type="text" placeholder="Marry Doe"/>
          <label>
            <b>
              Password<span style={{ color: "red" }}>*</span>
            </b>
          </label>
        </div>
        <div className="input-group mt-4">
          <input type="text" placeholder="Marry Doe"/>
          <label>
            <b>Company name</b>
          </label>
        </div>
        <h6 className="text-heading">Are you an Agency?</h6>

        <div className="radio-type d-flex gap-4">
          <label className="form-label fw-bold">
            <input
              type="radio"
              name="agency"
              value="yes"
              onChange={(e) => setAgency(e.target.value)}
              className="input-type"
              defaultChecked 
            />
            Yes
          </label>

          <label className="form-label fw-bold ">
            <input
              type="radio"
              name="agency"
              value="no"
              onChange={(e) => setAgency(e.target.value)}
            />
            No
          </label>
        </div>
        <button className="signup-create-btn" onClick={account}>Create Account</button>
      </div>
    </div>
  );
};

export default Signup;
