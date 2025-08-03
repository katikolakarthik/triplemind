import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AIComparison from "./components/AIComparison";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AIComparison />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;