import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import ErrorBoundary from "./ErrorBoundary";
import Navbar from "./components/Navbar";

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Navbar />  {/* <-- acá va con mayúscula */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  )        
}  

export default App