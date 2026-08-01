import Navbar from "./components/navbar/Navbar.jsx";
import Sidebar from "./components/sidebar/Sidebar.jsx";
import Banner from "./components/banner/Banner.jsx";
import { Route, Routes } from "react-router-dom";

import Dashbord from "./router/dashbord/Dashbord.jsx";
import Teacher from "./router/teacher/Teacher.jsx";
import Student from "./router/student/Student.jsx";
import Attendance from "./router/attendance/Attendance.jsx";

import StudentDash from "./router/studentDash/StudentDash.jsx";
import TeacherDash from "./router/teacherDash/TeacherDash.jsx";

const App = () => {
  return (
    <div className="app">
      <Sidebar />

      <div className="main">
        <Navbar />
        <Banner />

        <Routes>
          <Route path="/" element={<Dashbord />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/students" element={<Student />} />
          <Route path="/attendance" element={<Attendance />} />

          {/* Dashboard routes */}
          <Route path="/studentDash" element={<StudentDash />} />
          <Route path="/teacherDash" element={<TeacherDash />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
