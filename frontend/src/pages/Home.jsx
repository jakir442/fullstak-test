import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-6 text-center">
      <h2 className="text-4xl font-bold">Selamat Datang!</h2>
      <p className="text-gray-700 max-w-xl">
        Ini adalah aplikasi manajemen user dengan fitur CRUD lengkap. Tambah, lihat, dan edit user
        dengan mudah.
      </p>
      <div className="space-x-4">
        <Link
          to="/users"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-500 transition"
        >
          Lihat User
        </Link>
        <Link
          to="/add-user"
          className="bg-gray-200 text-gray-800 px-6 py-3 rounded hover:bg-gray-300 transition"
        >
          Tambah User
        </Link>
      </div>
    </div>
  );
}
