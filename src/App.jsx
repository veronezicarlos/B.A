import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Bombonas from "./Bombonas";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} /> 

        {/* Rotas protegidas / após login */}
        <Route path="/dashboard" element={<Dashboard />} /> 
        <Route path="/bombonas" element={<Bombonas />} /> 
      </Routes>
    </BrowserRouter>
  );
}