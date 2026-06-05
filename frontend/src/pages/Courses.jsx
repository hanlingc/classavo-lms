import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function Courses() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  const loadCourses = () => {
    api.get("/courses/").then((res) => {
      setCourses(res.data);
    });
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const joinCourse = async (courseID) => {
    try {
      await api.post(`/courses/${courseID}/join/`);
      alert("Joined course successfully!");
      loadCourses();
    } catch (error) {
      console.error(error);
      alert("Failed to join course.");
    }
  };

  const enrolledCourses = courses.filter(
    (course) => course.is_enrolled
  );

  const notEnrolledCourses = courses.filter(
    (course) => !course.is_enrolled
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Student Courses
        </h1>

        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">
          Enrolled Courses
        </h2>

        {enrolledCourses.length === 0 ? (
          <p>No enrolled courses yet.</p>
        ) : (
          enrolledCourses.map((course) => (
            <div
              key={course.id}
              className="border p-5 mb-4 rounded-xl shadow"
            >
              <h3 className="text-xl font-bold">
                {course.title}
              </h3>

              <p>{course.description}</p>

              <Link to={`/student/course/${course.id}`}>
                <button className="mt-3 border px-4 py-2 rounded hover:bg-gray-100">
                  Enter Course
                </button>
              </Link>
            </div>
          ))
        )}
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">
          Available Courses
        </h2>

        {notEnrolledCourses.length === 0 ? (
          <p>No available courses to join.</p>
        ) : (
          notEnrolledCourses.map((course) => (
            <div
              key={course.id}
              className="border p-5 mb-4 rounded-xl shadow"
            >
              <h3 className="text-xl font-bold">
                {course.title}
              </h3>

              <p>{course.description}</p>

              <button
                className="mt-3 border px-4 py-2 rounded hover:bg-gray-100"
                onClick={() => joinCourse(course.id)}
              >
                Join Course
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default Courses;