import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Company from "./pages/Company";
import Teen from "./pages/Teen";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Company />} />
        <Route path="/teen" element={<Teen />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
