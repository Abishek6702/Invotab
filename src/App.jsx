import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Registeration from "./Pages/Registeration";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ForgetPassword from "./Pages/ForgetPassword";
import Dashboard from "./Pages/Dashboard";
import Inventory from "./Pages/Inventory";
import Dashboard_Home from "./Pages/Dashboard_Home";
import Reports from "./Pages/Reports";
import Suppliers from "./Pages/Suppliers";
import Orders from "./Pages/Orders";
import ProfilePage from "./Pages/ProfilePage";
const App = () => {
  return (
    <>
      <ToastContainer position="top-right" autoClose={1500} />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Registeration />} />
        <Route path="/forget-password" element={<ForgetPassword />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="home" element={<Dashboard_Home />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="reports" element={<Reports />} />
          <Route path="suppliers" element={<Suppliers/>}/>
          <Route path="orders" element={<Orders/>}/>
          <Route path="profile" element={<ProfilePage/>}/>
        </Route>
      </Routes>
    </>
  );
};

export default App;
