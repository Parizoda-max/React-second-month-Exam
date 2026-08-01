import { FaArrowUp } from "react-icons/fa";
import { FaArrowDownLong } from "react-icons/fa6";
import RadialChart from "../../charts/radial/RadialChart";
import Column from "../../charts/column/Column";
import "./Dashbord.css";
import Line from "../../charts/line/Line";
import Calendar from "../../charts/calendar/Calendar";
import Messages from "../../charts/message/Message";
import Table from "../../charts/table/Table";
const Dashbord = () => {
  return (
    <div className="container">
      <div className="dashbord">
        <div className="card-price">
          <div className="student">
            <div className="degree">
              <small>
                <FaArrowUp />
                <b> 15%</b>
              </small>
              <img src="/point.png" alt="" />
            </div>
            <div className="student-price">
              <b>124,684</b>
              <p>Students</p>
            </div>
          </div>

          <div className="teacher">
            <div className="degree">
              <small>
                <FaArrowDownLong />
                <b> 3%</b>
              </small>
              <img src="/point.png" alt="" />
            </div>
            <div className="teacher-price">
              <b>12,379</b>
              <p>Teachers</p>
            </div>
          </div>

          <div className="staffs">
            <div className="degree">
              <small>
                <FaArrowUp />
                <b> 3%</b>
              </small>
              <img src="/point.png" alt="" />
            </div>
            <div className="staff-price">
              <b>29,300</b>
              <p>Staffs</p>
            </div>
          </div>

          <div className="awards">
            <div className="degree">
              <small>
                <FaArrowUp />
                <b> 5%</b>
              </small>
              <img src="/point.png" alt="" />
            </div>
            <div className="award-price">
              <b>95,800</b>
              <p>Awards</p>
            </div>
          </div>
        </div>

        <div className="charts">
          <div className="radial">
            <div className="child">
              <h4>Students</h4>
              <img className="point" src="/point.png" alt="" />
            </div>
            <RadialChart />
            <div className="text">
              <img src="/text.png" alt="" />
            </div>
          </div>
          <div className="column">
            <div className="attendance">
              <h2>
                <b>Attendance</b>
              </h2>

              <div className="btn">
                <button> Weekly</button>
                <button>Grade3</button>
              </div>
            </div>
            <Column />
          </div>
        </div>
        <div className="income">
          <div className="incomes">
            <Line />
          </div>

          <div className="price">
            <img src="/number.png" alt="" />
          </div>

          <div className="calendar">
            <Calendar />
          </div>

          <div className="message">
            <Messages />
          </div>
          <div className="activite">
            <img src="/activite.png" alt="" />
          </div>
          <div className="table">
            <Table />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
