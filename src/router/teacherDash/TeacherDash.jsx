import "./TeacherDash.css";
import { BsThreeDots } from "react-icons/bs";
import { FiCalendar } from "react-icons/fi";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import Score from "../../charts/score/Score";
import Custom from "../../charts/custom/Custom";
import { IoNotifications } from "react-icons/io5";
import { FaAward } from "react-icons/fa";
import { FaThumbsUp } from "react-icons/fa";
import Zoom from "../../charts/zoom/Zoom";

const TeacherDash = () => {
  return (
    <div className="teacherDash">
      <div className="teacher-left">
        <div className="teacher-banner">
          <div>
            <h2>Your teaching classes are increasing</h2>
            <h2>great about 30% than last year</h2>

            <div className="teacher-info">
              <span>
                <MdEmail />
                teacher@gmail.com
              </span>

              <span>
                <FaPhoneAlt />
                +22 1234 5670
              </span>
            </div>
          </div>
        </div>

        <div className="teacher-cards">
          <div className="teacher-card">
            <div className="card-top">
              <small>Total Classes</small>
              <span className="green">↑ 15%</span>
            </div>
            <h2>147</h2>
          </div>

          <div className="teacher-card">
            <div className="card-top">
              <small>Total Students</small>
              <span className="red">↓ 5%</span>
            </div>
            <h2>3,250</h2>
          </div>

          <div className="teacher-card">
            <div className="card-top">
              <small>Total Hours</small>
              <span className="red">↑ 10%</span>
            </div>
            <h2>104,687</h2>
          </div>

          <div className="teacher-card">
            <div className="card-top">
              <small>Total Income</small>
              <span className="green">↑ 23%</span>
            </div>
            <h2>$1,682,500</h2>
          </div>
        </div>

        <div className="teacher-chart-row">
          <div className="teacher-chart-box">
            <div className="teacher-right">
              <div className="calendar-box">
                <div className="calendar-header">
                  <button className="arrow">&#10094;</button>

                  <h2>March 2030</h2>

                  <button className="arrow">&#10095;</button>
                </div>

                <div className="week-days">
                  <span>Sun</span>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                </div>

                <div className="calendar-days">
                  <span className="disable">28</span>
                  <span className="disable">29</span>
                  <span className="disable">30</span>
                  <span className="disable">31</span>
                  <span>01</span>
                  <span>02</span>
                  <span>03</span>

                  <span>04</span>
                  <span>05</span>
                  <span>06</span>
                  <span>07</span>
                  <span>08</span>
                  <span>09</span>
                  <span>10</span>

                  <span>11</span>
                  <span>12</span>
                  <span>13</span>
                  <span>14</span>
                  <span className="active-day">15</span>
                  <span>16</span>
                  <span>17</span>

                  <span>18</span>
                  <span>19</span>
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
                  <span className="disable">01</span>
                </div>
              </div>

              <div className="agenda-box">
                <div className="agenda-header">
                  <h2>Agenda</h2>

                  <button className="more-btn">•••</button>
                </div>

                <div className="agenda-card blue">
                  <div className="agenda-top">
                    <small>History 11 AP World History</small>
                    <span>8:00 AM - 9:00 AM</span>
                  </div>

                  <h3>Review Recent Test Results</h3>
                </div>

                <div className="agenda-card purple">
                  <div className="agenda-top">
                    <small>History 12</small>
                    <span>10:00 AM - 11:30 AM</span>
                  </div>

                  <h3>Lecture on Cold War</h3>
                </div>

                <div className="agenda-card yellow">
                  <div className="agenda-top">
                    <small>History 10A</small>
                    <span>4:30 PM - 5:30 PM</span>
                  </div>

                  <h3>Prepare for Tomorrow's Debate</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="scores">
          <Score />
        </div>

        <div className="customs">
          <Custom />
        </div>

        <div className="smss">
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

        <div className="zoom">
          <Zoom />
        </div>
      </div>
    </div>
  );
};

export default TeacherDash;
