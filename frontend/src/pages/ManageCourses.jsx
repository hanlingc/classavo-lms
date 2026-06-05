import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    const response = await api.get("/courses/");
    setCourses(response.data);
  };

  const createCourse = async () => {
    try {
      await api.post("/courses/", {
        title,
        description,
      });

      setTitle("");
      setDescription("");
      setShowModal(false);

      loadCourses();

      alert("Course created successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to create course.");
    }
  };

  const deleteCourse = async (courseId) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await api.delete(`/courses/${courseId}/`);

      setCourses(
        courses.filter(
          (course) => course.id !== courseId
        )
      );

      alert("Course deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to delete course.");
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Manage Courses
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Logout
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            + Create Course
          </button>
        </div>
      </div>

      {courses.length === 0 ? (
        <p className="text-gray-500">
          No courses created yet.
        </p>
      ) : (
        <div className="space-y-5">
          {courses.map((course) => (
            <div
              key={course.id}
              className="border rounded-xl p-5 shadow-sm"
            >
              <h2 className="text-2xl font-semibold mb-2">
                {course.title}
              </h2>

              <p className="text-gray-600 mb-4">
                {course.description}
              </p>

              <div className="flex gap-3">
                <Link
                  to={`/instructor/course/${course.id}`}
                >
                  <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">
                    Enter Course
                  </button>
                </Link>

                <button
                  onClick={() =>
                    deleteCourse(course.id)
                  }
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Delete Course
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-[500px] shadow-xl">
            <h2 className="text-2xl font-bold mb-4">
              Create Course
            </h2>

            <input
              className="w-full border p-3 rounded mb-4"
              placeholder="Course Title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <textarea
              className="w-full border p-3 rounded mb-4 h-32"
              placeholder="Course Description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={createCourse}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageCourses;