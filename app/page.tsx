"use client";

import { useState } from "react";
import ARSunglass from "./components/ARSunglass";

export default function Home() {
  const [showAR, setShowAR] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <button
        onClick={() => setShowAR(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-200"
      >
        Try On My Glass
      </button>
      {showAR && <ARSunglass onClose={() => setShowAR(false)} />}
    </div>
  );
}
