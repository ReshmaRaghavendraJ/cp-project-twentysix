import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Viewallappliedpension() {
  const [appliedpensionlist, setAppliedpensionlist] = useState([]);

  useEffect(() => {
    displayallappliedpension();
  }, []);

  function displayallappliedpension() {
    axios
      .get("http://localhost:8080/displayallappliedpension")
      .then((res) => {
        setAppliedpensionlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
  <>
    <div className="p-4">

      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-xl shadow-xl mb-10">
        <h1 className="text-3xl font-extrabold tracking-wide">
          View All Applied Pension Users
        </h1>
        <p className="opacity-90 text-sm mt-1">View all pension applied users</p>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {appliedpensionlist.map((u, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-2xl border border-blue-300 p-6 hover:shadow-2xl transition-all duration-300"
          >
            {/* Image */}
            <div className="flex justify-center mb-4">
              <img
                src={u.pic}
                alt="User Pic"
                className="w-32 h-32 object-cover rounded-xl shadow-md border"
              />
            </div>

            {/* Card Content */}
            <div className="space-y-2 text-gray-700">

              <p>
                <span className="font-bold text-blue-700">Applied Pension ID:</span>{" "}
                {u.appliedpensionid}
              </p>

              <p>
                <span className="font-bold">User Name:</span> {u.user1?.username}
              </p>

              <p>
                <span className="font-bold">Email:</span> {u.user1?.emailid}
              </p>

              <p>
                <span className="font-bold">Aadhar No:</span> {u.aadharcardno}
              </p>

              <p>
                <span className="font-bold">Category:</span> {u.category1?.category}
              </p>

              <p>
                <span className="font-bold">Created Date:</span> {u.createddate}
              </p>

              {/* Status Badge */}
              <p>
                <span
                  className={`px-3 py-1 text-sm font-semibold rounded-full 
                    ${
                      u.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : u.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }
                  `}
                >
                  {u.status}
                </span>
              </p>

            </div>
          </div>
        ))}

        {/* No Data */}
        {appliedpensionlist.length === 0 && (
          <div className="col-span-full text-center text-gray-500 text-lg py-10">
            ❌ No Applied Pension Records Found
          </div>
        )}
      </div>
    </div>
  </>
)
}
