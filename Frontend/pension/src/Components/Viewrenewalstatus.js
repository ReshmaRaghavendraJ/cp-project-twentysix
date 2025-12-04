import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiMapPin } from "react-icons/fi";

export default function Viewrenewalstatus() {
const [renewallist, setRenewallist] = useState([]);
const [locations, setLocations] = useState({});
const usrid = sessionStorage.getItem("usrid");

useEffect(() => {
getrenewals();
}, []);

function getrenewals() {
axios
.get(`http://localhost:8080/getrenewals/${usrid}`)
.then((res) => setRenewallist(res.data))
.catch((err) => toast.error(err.response?.data || "Error fetching renewal status"));
}

function fetchLocation(lat, lon, id) {
axios
.get(`https://nominatim.openstreetmap.org/reverse`, { params: { lat, lon, format: "json" } })
.then((res) => setLocations((prev) => ({ ...prev, [id]: res.data.display_name })))
.catch(() => setLocations((prev) => ({ ...prev, [id]: "Unknown Location" })));
}

return (
<> <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-wide">
View Renewal of Pension Status Details </h2>

  {renewallist.length > 0 ? (
    <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-cols-3 gap-8">
      {renewallist.map((item, index) => {
        const user = item?.user3;
        const applied = item?.appliedpension4;
        const locationName = locations[item.appliedpensionid];

        return (
          <div
            key={index}
            className="relative rounded-2xl shadow-lg bg-white overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">{user?.username || "No Name"}</h3>
                <span className="text-xs bg-white text-blue-600 px-2 py-1 rounded-full shadow">
                  ID: {applied?.appliedpensionid}
                </span>
              </div>
            </div>

            {/* Profile Image */}
            <div className="flex justify-center -mt-16">
              {item?.pic || user?.pic ? (
                <img
                  src={item?.pic || user?.pic}
                  alt="Profile"
                  className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-4xl border-4 border-white shadow-lg">
                  👤
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-6 space-y-2 text-gray-700 text-center">
              <p>
                <span className="font-semibold">Age:</span> {item.appliedpension4?.age || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Phone:</span> {item.appliedpension4?.phoneno || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Address:</span> {item.appliedpension4?.address || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Aadhar:</span> {item.appliedpension4?.aadharcardno || "N/A"}
              </p>
              <p className="flex items-center justify-center gap-2">
                <span className="font-semibold">Location:</span> {locationName || "Fetching..."}
                {item.lat && item.lon && (
                  <FiMapPin
                    className="text-red-500 bg-white rounded-full p-1 cursor-pointer hover:bg-red-100 hover:text-red-700"
                    size={22}
                    title="View on Map"
                    onClick={() =>
                      window.open(`https://www.google.com/maps?q=${item.lat},${item.lon}`, "_blank")
                    }
                  />
                )}
              </p>

              {/* Renewal Status */}
              <p>
                <span className="font-semibold">Status:</span>{" "}
                <span
                  className={`px-2 py-1 rounded-full font-medium ${
                    item?.renewalstatus === "Pending"
                      ? "bg-yellow-200 text-yellow-800"
                      : item?.renewalstatus === "Alive"
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {item?.renewalstatus || "N/A"}
                </span>
              </p>

              {/* Status Message */}
              <p>
                <span className="font-semibold">Message:</span>{" "}
                <span
                  className={`px-2 py-1 rounded-full font-medium ${
                    item?.renewalstatus === "Still Alive"
                      ? "bg-green-200 text-green-800"
                      : item?.renewalstatus === "Expired"
                      ? "bg-red-200 text-red-800"
                      : "bg-yellow-200 text-yellow-800"
                  }`}
                >
                  {item?.renewalstatus === "Still Alive"
                    ? "Pension Will Continue"
                    : item?.renewalstatus === "Expired"
                    ? "Pension Will be Stopped"
                    : "Pending Approval"}
                </span>
              </p>
            </div>

            {/* Category */}
            <div className="px-6 mb-4 flex justify-center">
              <span className="bg-indigo-100 text-indigo-600 px-3 py-1 text-xs rounded-full font-medium shadow">
                Category: {applied?.category1?.category || "N/A"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  ) : (
    <div className="text-center py-6 text-gray-500 text-lg">
      No Renewals status found
    </div>
  )}
</>

);
}
