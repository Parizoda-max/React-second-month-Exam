import "./Sidebar.css";
import { Link } from "react-router-dom";
const Sidebar = () => {
  return (
    <div className="container">
      <div className="sidebar">
        <div className="sidebar-top">
          <img src="/wisdom.png" alt="" />
          <h2>SchoolHub</h2>
        </div>
        <div className="sidebar-row">
          <small>MENU</small>
          <div className="sidebar-list">
            <ul>
              <li>
                <Link to="/" className="linkDash">
                  <img src="/dashbord.png" alt="" />
                  <p>
                    {" "}
                    <b>Dashboard</b>
                  </p>
                </Link>
              </li>
              <li>
                <Link to="/teacher" className="link">
                  <img src="/teacher.png" alt="" />
                  <p>Teachers</p>
                </Link>
              </li>
              <li>
                <Link to="/students" className="link">
                  <img src="/student.png" alt="" />
                  <p> Students</p>
                </Link>
              </li>
              <li>
                <Link to="/attendance" className="link">
                  <img src="/attendance.png" alt="" />
                  <p>Attendance</p>
                </Link>
              </li>
              <li>
                <Link to="#" className="link">
                  <img src="/finance.png" alt="" />
                  <p> Finance </p>
                </Link>
              </li>
              <li>
                <Link to="#" className="link">
                  <img src="/notice.png" alt="" />
                  <p>Notice</p>
                </Link>
              </li>
              <li>
                <Link to="/studentDash" className="link">
                  <img src="/calendar.png" alt="" />
                  <p>StudentDash</p>
                </Link>
              </li>
              <li>
                <Link to="/teacherDash" className="link">
                  <img src="/library.png" alt="" />
                  <p>TeacherDash</p>
                </Link>
              </li>
              <li>
                <Link to="#" className="link">
                  <img src="/message.png" alt="" />
                  <p>Message</p>
                </Link>
              </li>
            </ul>

            <ul>
              <small>Other</small>
              <li>
                <Link to="#" className="link">
                  <img src="/profile.png" alt="" />
                  <p>Profile</p>
                </Link>
              </li>
              <li>
                <Link to="#" className="link">
                  <img src="/setting.png" alt="" />
                  <p>Settings</p>
                </Link>
              </li>
              <li>
                <Link to="#" className="link">
                  <img src="/logout.png" alt="" />
                  <p>Log out</p>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div></div>

        <div className="sidebar-button">
          <div className="better">
            <h2>Let’s Manage Your Data Better in Your Hand</h2>
            <button>Download the App</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
