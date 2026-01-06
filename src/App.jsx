import "./App.css";
import LogIn from "./components/pages/LogIn";
import { Routes, Route } from "react-router-dom";
import ForgetPassword from "./components/pages/ForgetPassword";
import Register from "./components/pages/Register";
import Home from "./components/pages/Home";
import Dashoard from "./components/pages/Dashoard";
function App() {
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/forgetPassword" element={<ForgetPassword />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashoard />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
