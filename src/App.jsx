import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home, LoginSignup } from "./pages";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/register" element={<LoginSignup />} />
      </Routes>
    </Router>
  );
}

export default App;
