import "./Navbar.css";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosNotifications } from "react-icons/io";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar-input">
        <IoSearchOutline className="search-icon" />
        <input type="text" placeholder="Search" />
      </div>

      <div className="navbar-user">
        <div className="navbar-icons">
          <img src="/message.png" alt="messages" />
          <IoIosNotifications className="notif-icon" />
        </div>

        <div className="profile-info">
          <div className="user-text">
            <h4>Linda Adora</h4>
            <small>Admin</small>
          </div>
          <img src="/photo.png" alt="user photo" className="user-avatar" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
