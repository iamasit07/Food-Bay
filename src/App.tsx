import { Route, Routes } from "react-router-dom";
import "./App.css";
import Signup from "@/pages/signup";
import Signin from "@/pages/signin";
import Landing from "@/pages/landing";
import Dashboard from "./pages/dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
