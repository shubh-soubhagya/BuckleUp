import { Link } from "react-router-dom";

const StudentLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-blue-700 text-white p-4">
        <h2 className="text-lg font-semibold mb-4">Student</h2>
        <nav className="flex flex-col gap-2">
          <Link to="/student/dashboard">Dashboard</Link>
          <Link to="/student/courses">Courses</Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 bg-gray-100">
        {children}
      </main>
    </div>
  );
};

export default StudentLayout;
