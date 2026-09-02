import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CropScan from "./pages/CropScan";
import AnalysisResult from "./pages/AnalysisResult";
import ScanHistory from "./pages/ScanHistory";
import RiskInformation from "./pages/RiskInformation";

import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/scan"
          element={<CropScan />}
        />

        <Route
          path="/result"
          element={<AnalysisResult />}
        />

        <Route
          path="/history"
          element={<ScanHistory />}
        />

        <Route
          path="/risk"
          element={<RiskInformation />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;