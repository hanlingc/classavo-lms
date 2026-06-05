import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetails";
import ManageCourses from "./pages/ManageCourses";
import CreateChapter from "./pages/CreateChapter";
import ReadChapter from "./pages/ReadChapter";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Student */}
        <Route path="/student/courses" element={<Courses />} />
        <Route
          path="/student/course/:id"
          element={<CourseDetail role="student" />}
        />

        {/* Instructor */}
        <Route
          path="/instructor/courses"
          element={<ManageCourses />}
        />

        <Route
          path="/instructor/course/:id"
          element={<CourseDetail role="instructor" />}
        />

        <Route
          path="/instructor/course/:courseId/create-chapter"
          element={<CreateChapter />}
        />

        {/* Chapter Reader */}
        <Route
          path="/chapters/:id"
          element={<ReadChapter />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;