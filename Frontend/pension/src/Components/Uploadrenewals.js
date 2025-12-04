import { useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Uploadrenewals() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [photo, setPhoto] = useState(null);
  const [appliedpensionid, setAppliedpensionid] = useState("");
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");

  const usrid = sessionStorage.getItem("usrid");

  // Start Camera
  const startCamera = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Camera Error:", err));
  };

  // Get Latitude & Longitude
  const getLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported!");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLon(pos.coords.longitude);
        toast.success("Location Captured!");
      },
      () => toast.error("Location access denied!")
    );
  };

  // Capture Photo from Camera
  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/jpeg");
    setPhoto(imageData);
      getLocation();   // 🔥 Capture location IMMEDIATELY after capturing photo
  };

  // Upload to Backend
  const uploadrenewals = () => {
    

    if (!appliedpensionid) {
      toast.error("Enter Applied Pension ID!");
      return;
    }

  
    axios
      .post(
        `http://localhost:8080/uploadrenewals/${usrid}/${appliedpensionid}`,
        { pic: photo, lat: lat, lon: lon }
      )
      .then(() => {
        toast.success("Renewal Uploaded Successfully!");
        setPhoto(null);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Upload Failed");
      });
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Upload Live Photo for Renewal</h2>

      {/* Applied Pension ID Input */}
      <input
        type="number"
        placeholder="Enter Applied Pension ID"
        value={appliedpensionid}
        onChange={(e) => setAppliedpensionid(e.target.value)}
        className="border p-2 rounded mb-4 w-72"
      />

      {/* Camera Preview */}
      <video
        ref={videoRef}
        autoPlay
        className="w-80 mx-auto border rounded-xl"
      ></video>

      <br />

      <button
        onClick={startCamera}
        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg shadow"
      >
        Start Camera
      </button>

      <button
        onClick={capturePhoto}
        className="mt-4 ml-3 bg-green-600 text-white px-5 py-2 rounded-lg shadow"
      >
        Capture Photo
      </button>

      <canvas ref={canvasRef} className="hidden"></canvas>

      {/* Captured Photo Preview */}
      {photo && (
        <div className="mt-6">
          <img
            src={photo}
            alt="Captured"
            className="w-80 mx-auto border-4 border-indigo-500 rounded-xl"
          />

        

          {/* Show captured location */}
          {lat && lon && (
            <p className="mt-3 font-semibold text-green-700">
              Location: {lat}, {lon}
            </p>
          )}

          {/* Upload Button */}
          <button
            onClick={uploadrenewals}
            className="mt-5 bg-purple-600 text-white px-6 py-2 rounded-lg shadow-lg"
          >
            Upload
          </button>
        </div>
      )}
    </div>
  );
}
