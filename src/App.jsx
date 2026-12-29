import React, { useEffect } from "react";
import "@/App.css";
import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Privacy from "@/pages/Privacy";
import ServiceDetail from "@/pages/ServiceDetail";
import NotFound from "@/pages/NotFound";
import ScrollManager from "@/components/site/ScrollManager";
import { Toaster } from "sonner";

function App() {
  // The page can be tapped before React has started. This tells the small script
  // from scripts/prerender.js that buttons work now, so it can repeat the tap.
  useEffect(() => {
    window.dispatchEvent(new Event("app-ready"));
  }, []);

  return (
    <div className="App">
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service/:id" element={<ServiceDetail />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
