import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import UserList from "./pages/UserList";
import AddUser from "./pages/AddUser";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen w-full">
        <Navbar />
        <main className="flex-grow w-full px-4 sm:px-6 md:px-8 lg:px-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/add-user" element={<AddUser />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
