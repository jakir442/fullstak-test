import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const data = await getUsers();
    setUsers(data);
    setFilteredUsers(data); // awalnya tampil semua
  }

  async function handleDelete(id) {
    await deleteUser(id);
    fetchUsers();
  }

  function handleSearchEnter(e) {
    if (e.key === "Enter") {
      const results = users.filter(
        (user) =>
          user.nama.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredUsers(results);
    }
  }

  function handleSearchChange(e) {
    setSearch(e.target.value);
    // jika input dikosongkan, tampilkan semua user
    if (e.target.value === "") setFilteredUsers(users);
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-4">Daftar User</h2>
      <input
        type="text"
        placeholder="Cari user..."
        value={search}
        onChange={handleSearchChange}
        onKeyDown={handleSearchEnter} // trigger saat Enter
        className="border p-2 rounded mb-4 w-full max-w-sm"
      />

      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-900 text-white text-sm sm:text-base rounded">
          <thead>
            <tr className="bg-gray-700">
              <th className="py-2 px-2 sm:px-4">Nama</th>
              <th className="py-2 px-2 sm:px-4">Email</th>
              <th className="py-2 px-2 sm:px-4">Nomor Telepon</th>
              <th className="py-2 px-2 sm:px-4">Departemen</th>
              <th className="py-2 px-2 sm:px-4">Status</th>
              <th className="py-2 px-2 sm:px-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user._id} className="border-b border-gray-700">
                <td className="py-2 px-2 sm:px-4">{user.nama}</td>
                <td className="py-2 px-2 sm:px-4">{user.email}</td>
                <td className="py-2 px-2 sm:px-4">{user.nomorTelepon}</td>
                <td className="py-2 px-2 sm:px-4">{user.departemen}</td>
                <td className="py-2 px-2 sm:px-4">{user.statusAktif ? "Active" : "Inactive"}</td>
                <td className="py-2 px-2 sm:px-4 space-x-2">
                  <button
                    className="bg-red-600 px-2 py-1 rounded hover:bg-red-500"
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-4">
                  Tidak ada user ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
