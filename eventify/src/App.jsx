
import { Routes, Route } from "react-router-dom";
import UserRegister from './pages/UserRegister';
import UserLogin from './pages/UserLogin';
import HomePage from './pages/HomePage';
import OurEvents from './section/HomePage/OurEvents';
import NavBar from './section/HomePage/NavBar';
import { useState } from "react";


export default function App() {

  const[token,setToken]=useState("");
  return (
    <>
      <NavBar token={token} setToken={setToken}/>

      <Routes>
        <Route path="/register" element={<UserRegister />} />
        <Route path="/login" element={<UserLogin setToken={setToken} />} />
        <Route path="/" element={<HomePage />} />
        
        {/* Protected Route */}
        <Route
          path="/events"
         element={<OurEvents/>}
        />
      </Routes>
    </>
  );
}
  