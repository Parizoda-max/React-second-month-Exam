import "./Teacher.css";
import teachers from "./TeacherData.js";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoFilter } from "react-icons/io5";
import { HiOutlineDownload } from "react-icons/hi";
import { FiPlus } from "react-icons/fi";

const Teacher = () => {
  const [search, setSearch] = useState("");

  const filterTeachers = teachers.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="teachers">
      <div className="teacher-header">
        <h2>Teachers</h2>
        <button className="add-btn">
          <FiPlus />
          Add Teacher
        </button>
      </div>

      <div className="teacher-top">
        <div className="teacher-search">
          <CiSearch />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="teacher-icons">
          <button>
            <IoFilter />
          </button>

          <button>
            <HiOutlineDownload />
          </button>
        </div>
      </div>

      <div className="teacher-table">
        <table>
          <thead>
            <tr>
              <th>
                <input type="checkbox" />
              </th>
              <th>Teacher</th>
              <th>School ID</th>
              <th>Subject</th>
              <th>Classes</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filterTeachers.map((item) => (
              <tr key={item.id}>
                <td>
                  <input type="checkbox" />
                </td>

                <td>
                  <div className="teacher-info">
                    <div className="avatar">{item.name.charAt(0)}</div>

                    <div>
                      <h4>{item.name}</h4>
                      <p>{item.email}</p>
                    </div>
                  </div>
                </td>

                <td>{item.schoolId}</td>

                <td>{item.subject}</td>

                <td>{item.classes}</td>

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

export default Teacher;
