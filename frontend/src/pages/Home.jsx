import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-5xl font-bold mb-12">
        Classavo LMS
      </h1>

      <div className="flex gap-10 w-full justify-center">
        <Link to="/student/courses" className="w-[30%]">
          <button className="w-full h-40 text-3xl font-bold border rounded-2xl bg-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:bg-blue-100">
            Student
          </button>
        </Link>

        <Link to="/instructor/courses" className="w-[30%]">
          <button className="w-full h-40 text-3xl font-bold border rounded-2xl bg-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:bg-purple-100">
            Instructor
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;