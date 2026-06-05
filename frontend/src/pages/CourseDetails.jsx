import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link, useParams, useNavigate } from "react-router-dom";

function CourseDetail({ role }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);

  const loadCourse = async () => {
    const response = await api.get(`/courses/${id}/`);
    setCourse(response.data);
  };

  useEffect(() => {
    loadCourse();
  }, [id]);

  const toggleVisibility = async (chapter) => {
    try {
      await api.patch(`/chapters/${chapter.id}/`, {
        is_public: !chapter.is_public,
      });

      loadCourse();
    } catch (error) {
      console.error(error);
      alert("Failed to update chapter visibility.");
    }
  };

  if (!course) {
    return <div className="p-6">Loading...</div>;
  }

  const publicChapters =
    course.chapters?.filter((chapter) => chapter.is_public) || [];

  const chaptersToShow =
    role === "instructor" ? course.chapters || [] : publicChapters;

  const goBack = () => {
    if (role === "instructor") {
      navigate("/instructor/courses");
    } else {
      navigate("/student/courses");
    }
  };

  return (
    <div className="p-8">
      <button
        onClick={goBack}
        className="mb-6 px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
      >
        ← Back to Courses
      </button>

      <div className="border rounded-xl p-6 shadow mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-3">
              {course.title}
            </h1>

            <p className="text-gray-700">
              {course.description}
            </p>
          </div>

          {role === "instructor" && (
            <Link to={`/instructor/course/${course.id}/create-chapter`}>
              <button className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                + Create Chapter
              </button>
            </Link>
          )}
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">
        Chapters
      </h2>

      {chaptersToShow.length === 0 ? (
        <p className="text-gray-500">
          No chapter posted yet.
        </p>
      ) : (
        <div className="space-y-4">
          {chaptersToShow.map((chapter) => (
            <div
              key={chapter.id}
              className="border rounded-lg p-4 hover:shadow-md transition"
            >
              <Link
                to={`/chapters/${chapter.id}`}
                className="text-lg font-semibold hover:underline"
              >
                {chapter.title}
              </Link>

              {role === "instructor" && (
                <div className="flex items-center gap-3 mt-2">
                  <span
                    className={`text-sm font-medium ${
                      chapter.is_public
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {chapter.is_public ? "Public" : "Private"}
                  </span>

                  <button
                    onClick={() => toggleVisibility(chapter)}
                    className={`px-3 py-1 rounded text-white text-sm ${
                      chapter.is_public
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {chapter.is_public
                      ? "Make Private"
                      : "Make Public"}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CourseDetail;