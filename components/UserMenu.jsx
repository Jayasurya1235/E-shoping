import { useState } from "react";
import { useNavigate } from "react-router-dom";
import playClickSound from "../utils/soundUtils";
import "../styles/UserMenu.css";

function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLoginClick = () => {
    try {
      playClickSound();
    } catch (e) {}
    navigate("/login/user");
    setIsOpen(false);
  };

  const handleSigninClick = () => {
    try {
      playClickSound();
    } catch (e) {}
    navigate("/signin");
    setIsOpen(false);
  };

  const handleLogout = () => {
    try {
      playClickSound();
    } catch (e) {}
    // Logout logic here
    setIsOpen(false);
  };

  return (
    <div className="user-menu-container">
      <button
        className="user-toggle-btn"
        onClick={() => {
          try {
            playClickSound();
          } catch (e) {}
          setIsOpen(!isOpen);
        }}
        title="User Menu"
      >
        <i className="bi bi-person-circle"></i>
      </button>

      {isOpen && (
        <div className="user-dropdown">
          <div className="user-dropdown-header">
            <h5>Account</h5>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>

          <div className="user-menu-items">
            <button className="user-menu-item" onClick={handleLoginClick}>
              <i className="bi bi-box-arrow-in-right"></i>
              <span>Login</span>
            </button>
            <button className="user-menu-item" onClick={handleSigninClick}>
              <i className="bi bi-person-plus"></i>
              <span>Sign Up</span>
            </button>
            <div className="user-menu-divider"></div>
            <button className="user-menu-item" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
