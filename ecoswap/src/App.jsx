// React / Router imports
import { useState } from 'react'
import { Routes, Route } from "react-router-dom";

// Page & component imports
import Home from "./Pages/Home"                                                                    
import Login from "./Pages/Login";
import ItemDetails from "./Pages/Itemdetails";
import Navbar from "./Components/Navbar";
import Signup from "./Pages/Signup";
import AddItem from "./Pages/AddItem";
import Profile from "./Pages/Profile";

// Authentication context provider
import { AuthProvider } from "./Authentication/Authcontext";

function App() {
  return (
    // Provide authentication state to the app and render routes
    <AuthProvider>
      {/* Top navigation shown on all pages */}
      <Navbar />

      {/* Application routes */}
      <Routes>
        <Route path="/profile" element={<Profile />} />
        <Route path="/item/:id" element={<ItemDetails />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/add" element={<AddItem />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;