import { useState, Suspense, lazy } from "react";
import { MemoryRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";

import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import UsersPage from "./pages/UsersPage";
import LoginInfoPage from "./pages/LoginInfoPage";
import YoungPage from "./pages/YoungPage";
import DressingPage from "./pages/DressingPage";
import CaloriePage from "./pages/CaloriePage";
import PrescriptionPage from "./pages/PrescriptionPage";
import PathoPage from "./pages/PathoPage";
import AimodulesPage from "./pages/AimodulesPage";
import { OpenCvProvider } from "opencv-react";

function App() {
  return (
    <>
      <OpenCvProvider opencvpath={"./opencv/opencv.js"}>
        <Router>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/logininfo" element={<LoginInfoPage />} />
              <Route path="/young" element={<YoungPage />} />
              <Route path="/dressing" element={<DressingPage />} />
              <Route path="/calcount" element={<CaloriePage />} />
              <Route path="/prescription" element={<PrescriptionPage />} />
              <Route path="/patho" element={<PathoPage />} />
              <Route path="/aimodules" element={<AimodulesPage />} />
              
            </Routes>
          </Suspense>
        </Router>
      </OpenCvProvider>
    </>
  );
}

export default App;
