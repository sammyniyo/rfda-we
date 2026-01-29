import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      {/* MAIN PAGE */}
      <Route path="/" element={<Home />} />

      {/* Future pages */}
      {/* <Route path="/about" element={<About />} /> */}
      {/* <Route path="/services" element={<Services />} /> */}
      {/* <Route path="/guidelines" element={<Guidelines />} /> */}
    </Routes>
  );
}

export default App;
