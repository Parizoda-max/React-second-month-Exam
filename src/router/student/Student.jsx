import "./Student.css";
import students from "./StudentData.js";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FiEdit, FiPlus } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoFilter } from "react-icons/io5";
import { HiOutlineDownload } from "react-icons/hi";

const Student = () => {
  const [search, setSearch] = useState("");

  const filterStudents = students.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.grade.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="students">
      <div className="student-header">
        <h2>Students</h2>

        <button className="add-btn">
          <FiPlus />
          Add Student
        </button>
      </div>

      <div className="student-top">
        <div className="student-search">
          <CiSearch />

          <input
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="student-icons">
          <button>
            <IoFilter />
          </button>

          <button>
            <HiOutlineDownload />
          </button>
        </div>
      </div>

      <div className="student-table">
        <table>
          <thead>
            <tr>
              <th>
                <input type="checkbox" />
              </th>

              <th>Student</th>

              <th>Student ID</th>

              <th>Grade</th>

              <th>Class</th>

              <th>Phone</th>

              <th>Address</th>

              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filterStudents.map((item) => (
              <tr key={item.id}>
                <td>
                  <input type="checkbox" />
                </td>

                <td>
                  <div className="student-info">
                    <div className="avatar">{item.name.charAt(0)}</div>

                    <div>
                      <h4>{item.name}</h4>
                      <p>{item.email}</p>
                    </div>
                  </div>
                </td>

                <td>{item.studentId}</td>

                <td>{item.grade}</td>

                <td>{item.className}</td>

                <td>{item.phone}</td>

                <td>{item.address}</td>

                <td>
                  <div className="actions">
                    <button>
                      <FiEdit />
                    </button>

                    <button>
                      <RiDeleteBin6Line />
                    </button>

                    <button>
                      <BsThreeDotsVertical />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button>{"<"}</button>
        <button className="active">1</button>
        <button>2</button>
        <button>3</button>
        <button>{">"}</button>
      </div>
    </div>
  );
};

export default Student;
