"use client";

import { deeparLicenseKey } from "@/lib/config";
import React, { useEffect, useRef, useState } from "react";

interface ARSunglassProps {
  onClose: () => void;
}

// Global DeepAR instance to prevent multiple initializations
let globalDeepARInstance: any = null;
let isDeepARInitializing = false; // Add this flag

const ARSunglass: React.FC<ARSunglassProps> = ({ onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const deepARRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Remove isInitializing state

  useEffect(() => {
    const initializeDeepAR = async () => {
      // Prevent multiple initializations: if already initializing, just return
      if (isDeepARInitializing) {
        return;
      }
      isDeepARInitializing = true;
      if (deepARRef.current || globalDeepARInstance) {
        if (globalDeepARInstance) {
          deepARRef.current = globalDeepARInstance;
          setIsLoading(false);
        }
        isDeepARInitializing = false;
        return;
      }
      try {
        if (!canvasRef.current) return;
        // Dynamically import DeepAR only on client side
        const deepar = await import("deepar");
        if (!deeparLicenseKey) {
          setError(
            "DeepAR license key not found. Please add DEEPAR_LICENSE_KEY to your environment variables."
          );
          isDeepARInitializing = false;
          return;
        }
        // Initialize DeepAR without default effect
        const deepAR = await deepar.initialize({
          licenseKey: deeparLicenseKey,
          canvas: canvasRef.current,
        });
        // Add custom sunglass model using correct API
        await deepAR.switchEffect("/models/my-glass.deepar", {
          slot: "glasses",
        });
        deepARRef.current = deepAR;
        globalDeepARInstance = deepAR;
        setIsLoading(false);
      } catch (err) {
        console.error("DeepAR initialization error:", err);
        setError(
          "Failed to initialize AR. Please check your camera permissions and try again. If the issue persists, try refreshing the page."
        );
        setIsLoading(false);
      } finally {
        isDeepARInitializing = false;
      }
    };
    initializeDeepAR();
    // Cleanup function
    return () => {
      deepARRef.current = null;
    };
  }, []); // Empty dependency array to run only once

  const handleClose = () => {
    onClose();
  };

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-md mx-4 text-center">
          <h3 className="text-lg font-semibold text-red-600 mb-4">AR Error</h3>
          <p className="text-gray-700 mb-4">{error}</p>
          <div className="space-y-3">
            <button
              onClick={handleClose}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors mr-2"
            >
              Close
            </button>
            <button
              onClick={() => {
                globalDeepARInstance = null;
                window.location.reload();
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Loading overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-white text-lg">Initializing AR...</p>
            <p className="text-white text-sm mt-2">
              Please allow camera access when prompted
            </p>
          </div>
        </div>
      )}

      {/* AR Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
        style={{
          width: "100%",
          maxWidth: "640px",
          height: "auto",
          aspectRatio: "16/9",
          background: "#000",
          display: "block",
          margin: "0 auto",
        }}
      />

      {/* Close button */}
      <button
        onClick={handleClose}
        className="absolute top-4 right-4 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all z-20"
        aria-label="Close AR view"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 right-4 text-center">
        <p className="text-white text-sm bg-black bg-opacity-50 px-4 py-2 rounded-lg">
          Position your face in the camera to try on the sunglasses
        </p>
      </div>
    </div>
  );
};

export default ARSunglass;
