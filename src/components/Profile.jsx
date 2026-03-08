import React from "react";
import { FiCamera } from "react-icons/fi";

const Profile = () => {
  return (
    <div className="main">
      <div className="profile-mobile-screen">
        <div className="setting">
          <h6 className="heading-profile fs-5">Account Settings</h6>
        </div>
        <div className="profile-section">
          <div className="image-wrapper">
            <img src="prfl.jpg" alt="profile" className="profile-img" />
            <div className="camera-icon">
              <FiCamera />
            </div>
          </div>

          <div>
            <h6 className="name-email pt-2 fw-bold">Marry Doe</h6>
            <p className="email pt-0 p-0 fw-bold">Marry@gmail.com</p>
          </div>
        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>

        <div className="line1"></div>

        <div className="bottom-line"></div>
      </div>
    </div>
  );
};

export default Profile;
