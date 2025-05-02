import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import "./App.css";
import Navbar from "./Components/NavBar";
import Home from "./Components/Home";
import Saved from "./Components/Saved";
import Login from "./Components/Login";
import Footer from "./Components/Fotter";
import Register from "./Components/Register";
import LandingPage from "./Components/LandingPage";

const PrivateRoute = ({ element }) => {
  const isAuthenticated = localStorage.getItem("token"); // Check login status
  return isAuthenticated ? element : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<PrivateRoute element={<Home />} />} />
        <Route path="/saved" element={<PrivateRoute element={<Saved />} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      {/* Show Footer only if not on Login/Register Page */}
      {window.location.pathname !== "/login" && window.location.pathname !== "/register"  }
    </Router>
  );
}

export default App;


