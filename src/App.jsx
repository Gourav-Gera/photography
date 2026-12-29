import React from "react";
import "@/App.css";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Home from "@/pages/Home";
import ServiceDetail from "@/pages/ServiceDetail";
import NotFound from "@/pages/NotFound";
import ScrollManager from "@/components/site/ScrollManager";
import { Toaster } from "sonner";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="App">
        <ScrollManager />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service/:id" element={<ServiceDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster position="top-center" richColors />
      </div>
    </MotionConfig>
  );
}

export default App;
