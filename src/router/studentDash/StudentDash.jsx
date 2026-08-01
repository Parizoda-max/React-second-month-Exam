import "./StudentDash.css";

import { GoTasklist } from "react-icons/go";
import { ImStatsBars2 } from "react-icons/im";
import { FaMedal } from "react-icons/fa6";
import Custom from "../../charts/custom/Custom";
import { IoNotifications } from "react-icons/io5";
import { FaAward } from "react-icons/fa";
import { FaThumbsUp } from "react-icons/fa";
import Score from "../../charts/score/Score";
import Grade from "../../charts/grade/Grade";
import { CiSearch } from "react-icons/ci";
import { FiEdit2 } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoFilter } from "react-icons/io5";
const StudentDash = () => {
  return (
    <div className="studentDash">
      <div className="reward">
        <div className="welcome">
          <div className="circles"></div>
          <div className="mia">
            <h2>Welcome, Mia Williams</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt .
            </p>
            <div className="info">
              <div className="grade">
                <small>
                  <b>Grade12</b>
                </small>
                <small>
                  <b>miawilliams@mail.co</b>
                </small>
              </div>
              <div className="date">
                <small>
                  <b>November, 25 2009</b>
                </small>
                <small>
                  {" "}
                  <small>
                    <b>+28 1234 5678</b>
                  </small>
                </small>
              </div>
            </div>
          </div>
        </div>

        <div className="task">
          <div className="first">
            <div className="people">
              <div>
                <img src="/people.png" alt="" />
              </div>
              <div>
                <h2>97%</h2>
                <small>Attendance</small>
              </div>
            </div>

            <div className="people">
              <div className="people-icon">
                <GoTasklist />
              </div>
              <div>
                <h2>258%</h2>
                <small>Task Completed</small>
              </div>
            </div>
          </div>
          <div className="second">
            <div className="people">
              <div className="people-icon">
                <ImStatsBars2 />
              </div>
              <div>
                {" "}
                <h2>64%</h2>
                <small>Task in Progress</small>
              </div>
            </div>

            <div className="people">
              <div className="people-icon">
                <FaMedal />
              </div>
              <div>
                {" "}
                <h2>245%</h2>
                <small>Reward Points</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="custom">
        <Custom />
      </div>

      <div>
        <div className="recent">
          <div className="recent-top">
            <h2>Recent Activity</h2>
            <span>View All</span>
          </div>

          <div className="recent-body">
            <small>TODAY</small>

            <div className="recent-card">
              <div className="icon blue">
                <IoNotifications />
              </div>

              <div className="recent-text">
                <b>Reminder:</b> Attending Physics Group Meeting.
              </div>

              <p>1:00 PM</p>
            </div>

            <div className="recent-card">
              <div className="icon blue">
                <IoNotifications />
              </div>

              <div className="recent-text">
                <b>Reminder:</b> Art Supplies Collection.
              </div>

              <p>10:30 AM</p>
            </div>

            <div className="recent-card">
              <div className="icon purple">
                <FaAward />
              </div>

              <div className="recent-text">
                You got <b>Award for 1st place student</b>
              </div>

              <p>10:30 AM</p>
            </div>

            <small>YESTERDAY</small>

            <div className="recent-card">
              <div className="icon blue">
                <IoNotifications />
              </div>

              <div className="recent-text">
                Biology with Ms. Carter Quiz <b>Scheduled</b>
              </div>

              <p>4:00 PM</p>
            </div>

            <div className="recent-card">
              <div className="icon yellow">
                <FaThumbsUp />
              </div>

              <div className="recent-text">
                <b>Received</b> Feedback on English Essay.
              </div>

              <p>9:15 AM</p>
            </div>

            <div className="recent-card">
              <div className="icon blue">
                <IoNotifications />
              </div>

              <div className="recent-text">
                <b>Submitted</b> Mathematics Assignment.
              </div>

              <p>2:45 PM</p>
            </div>

            <div className="recent-card">
              <div className="icon blue">
                <IoNotifications />
              </div>

              <div className="recent-text">
                <b>Submit</b> The Regional Robotics Champion.
              </div>

              <p>2:45 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="score">
        <Score />
      </div>
      <div className="Grades">
        <Grade />
      </div>

      <div className="card-right">
        <div className="recents-body">
          <h2 className="month">March 2030</h2>

          <div className="week">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          <div className="date">
            <span>28</span>
            <span>29</span>
            <span>30</span>
            <span>31</span>
            <span>1</span>
            <span>2</span>
            <span>3</span>

            <span>4</span>
            <span>5</span>
            <span>6</span>
            <span>7</span>
            <span>8</span>
            <span>9</span>
            <span>10</span>

            <span>11</span>
            <span>12</span>
            <span>13</span>
            <span>14</span>
            <span>15</span>
            <span>16</span>
            <span>17</span>

            <span>18</span>
            <span className="active">19</span>
            <span>20</span>
            <span>21</span>
            <span>22</span>
            <span>23</span>
            <span>24</span>

            <span>25</span>
            <span>26</span>
            <span>27</span>
            <span>28</span>
            <span>29</span>
            <span>30</span>
            <span>1</span>
          </div>
          <div className="agenda">
            <h3>Agenda</h3>

            <div className="event blue">
              <p>Monday - March 24, 2030</p>
              <h4>Homeroom & Announcement</h4>
              <small>Mathematics</small>
            </div>

            <div className="event purple">
              <p>Wednesday - April 26, 2024</p>
              <h4>Science Fair Preparation</h4>
              <small>Science</small>
            </div>

            <div className="event yellow">
              <p>Friday - April 28, 2024</p>
              <h4>History Documentary Viewing</h4>
              <small>History</small>
            </div>

            <div className="event pink">
              <p>Monday - April 31, 2024</p>
              <h4>Art Champion Announcement</h4>
              <small>Art</small>
            </div>
          </div>

          <div className="sms">
            <h3>Messages</h3>

            <div className="msg">
              <div className="circle"></div>
              <div>
                <h4>Ms. Carter</h4>
                <p>Don't forget tomorrow's lab report.</p>
              </div>
            </div>

            <div className="msg">
              <div className="circle"></div>
              <div>
                <h4>Jake</h4>
                <p>Hey, are we still meeting after school?</p>
              </div>
            </div>

            <div className="msg">
              <div className="circle"></div>
              <div>
                <h4>Coach Simmons</h4>
                <p>Practice is moved to 5 PM today.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="assigment">
        <div className="assignment-body">
          <div className="assignment-top">
            <h2>Assignments</h2>

            <div className="assignment-search">
              <div className="search-box">
                <CiSearch />
                <input type="text" placeholder="Search by Subject" />
              </div>

              <div className="filter-btn">
                <IoFilter />
              </div>
            </div>
          </div>

          <table className="assignment-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Task</th>
                <th>Subject</th>
                <th>Due Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>01</td>
                <td>Read Chapters 1–3</td>
                <td>English Literature</td>
                <td>May 1, 2024</td>
                <td>09:00 AM</td>
                <td>
                  <span className="progress">In Progress</span>
                </td>
                <td className="action">
                  <FiEdit2 />
                  <RiDeleteBin6Line />
                </td>
              </tr>

              <tr>
                <td>02</td>
                <td>Complete Problem Set #5</td>
                <td>Mathematics</td>
                <td>May 3, 2024</td>
                <td>10:30 AM</td>
                <td>
                  <span className="start">Not Started</span>
                </td>
                <td className="action">
                  <FiEdit2 />
                  <RiDeleteBin6Line />
                </td>
              </tr>

              <tr>
                <td>03</td>
                <td>Write Lab Report on Acid-Base Titration</td>
                <td>Chemistry</td>
                <td>May 5, 2024</td>
                <td>11:12 AM</td>
                <td>
                  <span className="progress">In Progress</span>
                </td>
                <td className="action">
                  <FiEdit2 />
                  <RiDeleteBin6Line />
                </td>
              </tr>

              <tr>
                <td>04</td>
                <td>Prepare for Oral Presentation</td>
                <td>History</td>
                <td>May 2, 2024</td>
                <td>12:00 PM</td>
                <td>
                  <span className="start">Not Started</span>
                </td>
                <td className="action">
                  <FiEdit2 />
                  <RiDeleteBin6Line />
                </td>
              </tr>

              <tr>
                <td>05</td>
                <td>Create Art Piece for Final Project</td>
                <td>Art</td>
                <td>May 6, 2024</td>
                <td>03:00 PM</td>
                <td>
                  <span className="progress">In Progress</span>
                </td>
                <td className="action">
                  <FiEdit2 />
                  <RiDeleteBin6Line />
                </td>
              </tr>
            </tbody>
          </table>

          <div className="assignment-bottom">
            <button className="page-btn">Previous</button>

            <p>Page 1 of 12</p>

            <button className="page-btn">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDash;
