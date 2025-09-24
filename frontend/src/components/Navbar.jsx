import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Manajemen User</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-200 text-gray-300">
            Home
          </Link>
          <Link to="/users" className="hover:text-gray-200 text-gray-300">
            User List
          </Link>
          <Link to="/add-user" className="hover:text-gray-200 text-gray-300">
            Add User
          </Link>
        </div>
      </div>
    </nav>
  );
}
