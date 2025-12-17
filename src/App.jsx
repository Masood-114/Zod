import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import LogIn from "./features/auth/LogIn";
import { Routes, Route } from "react-router-dom";
import ForgetPassword from "./features/auth/ForgetPassword";
import Register from "./features/auth/Register";
import Home from "./pages/Home";
import Dashoard from "./features/dashboard/Dashoard";

function App() {
  return (
    <>
      <div className=" flex items-center justify-center  min-h-screen bg-gray-100">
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
