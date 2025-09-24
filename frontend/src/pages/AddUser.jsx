import { useState } from "react";
import { addUser } from "../api";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    nomorTelepon: "",
    departemen: "",
    statusAktif: true,
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addUser(form);
    navigate("/users");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-3xl font-bold mb-4">Tambah User</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="nama"
          placeholder="Nama"
          value={form.nama}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          name="nomorTelepon"
          placeholder="Nomor Telepon"
          value={form.nomorTelepon}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          name="departemen"
          placeholder="Departemen"
          value={form.departemen}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="statusAktif"
            checked={form.statusAktif}
            onChange={handleChange}
          />
          <label>Status Aktif</label>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition"
        >
          Simpan
        </button>
      </form>
    </div>
  );
}
