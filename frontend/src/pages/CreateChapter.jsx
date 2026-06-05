import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

import { Plate, PlateContent, usePlateEditor } from "platejs/react";

const initialValue = [
  {
    type: "p",
    children: [{ text: "" }],
  },
];

function CreateChapter() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState(initialValue);
  const [isPublic, setIsPublic] = useState(false);

  const editor = usePlateEditor({
    value: initialValue,
  });

  const createChapter = async () => {
    await api.post("/chapters/", {
      course: courseId,
      title,
      content,
      is_public: isPublic,
    });

    alert("Chapter created successfully!");
    navigate(`/instructor/course/${courseId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <button
        onClick={() => navigate(`/instructor/course/${courseId}`)}
        className="mb-6 px-4 py-2 border rounded-lg hover:bg-gray-100"
      >
        ← Back to Course
      </button>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold mb-8">
          Create Chapter
        </h1>

        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Chapter Title
          </label>

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Enter chapter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
            />
            Public Chapter
          </label>
        </div>

        <div className="mb-8">
          <label className="block font-semibold mb-2">
            Chapter Content
          </label>

          <div className="border rounded-lg p-4 min-h-[350px]">
            <Plate
              editor={editor}
              onChange={({ value }) => {
                setContent(value);
              }}
            >
              <PlateContent
                placeholder="Write your chapter content here..."
                className="min-h-[300px] outline-none"
              />
            </Plate>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate(`/instructor/course/${courseId}`)}
            className="px-5 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={createChapter}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save Chapter
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateChapter;