import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Sendemailnotify() {
  const [appliedpensionlist, setAppliedpensionlist] = useState([]);
  const offclid = sessionStorage.getItem("offclid");

  useEffect(() => {
    getofficials();
  }, []);

  function getofficials() {
    axios
      .get(`http://localhost:8080/getofficials/${offclid}`)
      .then((res) => {
        const info = res.data;
        const id = info.department2.deptid;
        displayapprovedpension(id);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function displayapprovedpension(id) {
    axios
      .get(`http://localhost:8080/displayapprovedpension/${id}`)
      .then((res) => {
        setAppliedpensionlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function sendnotifications(userid)
  {
      axios
      .post(`http://localhost:8080/sendnotifications/${userid}/${offclid}`)
      .then((res) => {
        toast.success(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <>
      {/* Title */}
      <h2 className="text-4xl font-bold text-center text-black mb-10 tracking-wide drop-shadow-md">
        ✉️ Send Email Notifications for Renewal
      </h2>

      {/* Cards */}
      {appliedpensionlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {appliedpensionlist.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-3xl shadow-lg p-6 bg-white 
                         hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 
                         group relative overflow-hidden"
            >
              {/* Decorative Gradient Corner */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 to-purple-500"></div>

              {/* Badge */}
              <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow-md">
                ID : {item.appliedpensionid}
              </div>

              {/* Image */}
              <div className="flex justify-center">
                {item.pic ? (
                  <img
                    src={item.pic}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-indigo-100 shadow-md 
                               group-hover:scale-110 transition-all duration-500"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-4xl shadow-md">
                    👤
                  </div>
                )}
              </div>

              {/* Name */}
              <h3 className="text-2xl font-bold text-indigo-700 text-center mt-4">
                {item.user1?.username}
              </h3>

              {/* Details */}
              <div className="mt-4 space-y-1 text-center text-sm text-gray-700">
                <p>
                  <span className="font-semibold">Age:</span> {item.age}
                </p>
                <p>
                  <span className="font-semibold">Aadhar:</span>{" "}
                  {item.aadharcardno}
                </p>
                <p>
                  <span className="font-semibold">Address:</span> {item.address}
                </p>
                <p>
                  <span className="font-semibold">Phone:</span> {item.phoneno}
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  {item.user1?.emailid}
                </p>

                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  <span className="text-green-700 font-semibold">
                    {item.status}
                  </span>
                </p>
              </div>

              {/* Category */}
              <div className="mt-4 flex justify-center">
                <span className="bg-purple-100 text-purple-600 px-3 py-1 text-xs rounded-full shadow font-semibold">
                  Category: {item.category1?.category}
                </span>
              </div>

              {/* Button */}
              <div className="flex justify-center mt-6">
                <button
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 
                             text-white px-6 py-2 rounded-full shadow-lg font-medium 
                             transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                             onClick={()=>sendnotifications(item.user1?.userid)}
                >
                  🚀 Send Notification
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-500 text-lg">
          No Users Found.
        </div>
      )}
    </>
  );
}
