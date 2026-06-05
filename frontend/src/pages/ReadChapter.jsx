import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

function ReadChapter() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [chapter, setChapter] = useState(null);

  useEffect(() => {
    api.get(`/chapters/${id}/`).then((res) => {
      setChapter(res.data);
    });
  }, [id]);

  if (!chapter) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 border rounded-lg hover:bg-gray-100"
      >
        ← Back
      </button>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6">
          {chapter.title}
        </h1>

        {chapter.content?.map((block, index) => (
          <p key={index} className="mb-4 text-gray-700 leading-7">
            {block.children?.map((child) => child.text).join("")}
          </p>
        ))}
      </div>
    </div>
  );
}

export default ReadChapter;