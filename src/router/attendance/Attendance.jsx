import "./Attendance.css";
import attendance from "./AttendanceData";
import { FaCheck, FaTimes } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";

const days = [
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
];

const Attendance = () => {
  return (
    <div className="attendance">
      <div className="attendance-header">
        <h2>Attendance</h2>

        <div className="attendance-filter">
          <button>
            April 2024
            <MdKeyboardArrowDown />
          </button>

          <button>
            Week
            <MdKeyboardArrowDown />
          </button>

          <button>
            Class 10A
            <MdKeyboardArrowDown />
          </button>
        </div>
      </div>

      <div className="attendance-table">
        <table>
          <thead>
            <tr>
              <th className="student-column">Student Name</th>

              {days.map((day) => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {attendance.map((item) => (
              <tr key={item.id}>
                <td className="student-column">{item.name}</td>

                {item.attendance.map((status, index) => (
                  <td key={index}>
                    {status === "P" ? (
                      <div className="present">
                        <FaCheck />
                      </div>
                    ) : status === "A" ? (
                      <div className="absent">
                        <FaTimes />
                      </div>
                    ) : (
                      <span className="empty">-</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="attendance-footer">
        <button>Previous</button>

        <div className="pages">
          <span className="active">1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>...</span>
          <span>17</span>
        </div>

        <button>Next</button>
      </div>
    </div>
  );
};

export default Attendance;
