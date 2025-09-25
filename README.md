Aplikasi Manajemen User (Fullstack Test)

Project ini adalah aplikasi CRUD Manajemen User berbasis MERN (MongoDB, Express, React, Node.js) dengan Tailwind CSS.
Frontend dibangun dengan React + Vite, sedangkan backend menggunakan Express.js dengan database MongoDB.

- Cara Menjalankan Project

1. Clone Repository
   git clone https://github.com/username/fullstack-test.git
   cd fullstack-test

2. Jalankan Backend

Masuk ke folder backend:

cd backend
npm install
npm run dev

Secara default backend berjalan di:

http://localhost:5000

3. Jalankan Frontend

Masuk ke folder frontend:

cd frontend
npm install
npm run dev

Secara default frontend berjalan di:

http://localhost:5173

4. Deploy

Frontend → Bisa deploy ke Vercel / Netlify

Backend → Bisa deploy ke Render / Railway / Heroku

Database → Gunakan MongoDB Atlas

- Fitur Aplikasi
  Frontend

🔹 Routing dengan React Router (/, /users, /add-user)

🔹 Navbar & Footer responsif

🔹 Halaman Home dengan CTA untuk lihat & tambah user

🔹 User List menampilkan data dari API (tabel)

🔹 Add User form tambah user

🔹 Update & Delete user (CRUD lengkap)

🔹 Styling menggunakan Tailwind CSS

Backend

🔹 REST API berbasis Express.js

🔹 CRUD User (Create, Read, Update, Delete)

🔹 Koneksi ke MongoDB

🔹 Validasi input & error handling

🔹 Struktur modular (controller, model, route)

- Dokumentasi API

Base URL (local):

http://localhost:5000/api

1. Get All Users

Request

GET /api/users

Response

[
{
"_id": "650f1c1a123456",
"name": "John Doe",
"email": "john@example.com",
"age": 25
}
]

2. Get User by ID

Request

GET /api/users/:id

Response

{
"\_id": "650f1c1a123456",
"name": "John Doe",
"email": "john@example.com",
"age": 25
}

3. Add User

Request

POST /api/users
Content-Type: application/json

{
"name": "Jane Doe",
"email": "jane@example.com",
"age": 30
}

Response

{
"message": "User created successfully",
"user": {
"\_id": "650f1c1a654321",
"name": "Jane Doe",
"email": "jane@example.com",
"age": 30
}
}

4. Update User

Request

PUT /api/users/:id
Content-Type: application/json

{
"name": "Jane Smith",
"age": 31
}

Response

{
"message": "User updated successfully"
}

5. Delete User

Request

DELETE /api/users/:id

Response

{
"message": "User deleted successfully"
}

- Tech Stack

Frontend: React, Vite, Tailwind CSS, React Router

Backend: Node.js, Express.js, MongoDB, Mongoose

Deploy: Vercel (frontend), Render/Railway (backend), MongoDB Atlas (DB)
