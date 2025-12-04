import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Viewallrenewalpension()
 {
  const [renewalpensionlist, setRenewalpensionlist] = useState([]);

  useEffect(() => {
    getallrenewalpension();
  }, []);

  function getallrenewalpension() {
    axios
      .get("http://localhost:8080/getallrenewalpension")
      .then((res) => {
        setRenewalpensionlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

 return (
  <>
    <div className="p-4">

      {/* Page Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 rounded-xl shadow-xl mb-10">
        <h1 className="text-3xl font-extrabold tracking-wide">Renewal Pension Applications</h1>
        <p className="opacity-90 text-sm mt-1">View all renewal requests submitted by users</p>
      </div>

      {/* Card Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {renewalpensionlist.map((u, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-2xl border border-indigo-200 p-5 hover:shadow-2xl transition-all duration-300"
          >
            {/* Image */}
            <div className="flex justify-center mb-4">
              <img
                src={u.pic}
                alt="pic"
                className="w-32 h-32 object-cover rounded-xl shadow-md border"
              />
            </div>

            {/* Card Content */}
            <div className="space-y-2 text-gray-700">

              <p><span className="font-bold text-indigo-700">Renewal ID:</span> {u.renewalid}</p>
              <p><span className="font-bold">User Name:</span> {u.user3?.username}</p>
              <p><span className="font-bold">Email:</span> {u.user3?.emailid}</p>
              <p><span className="font-bold">Aadhar No:</span> {u.appliedpension4?.aadharcardno}</p>
              <p><span className="font-bold">Category:</span> {u.appliedpension4?.category1?.category}</p>
              <p><span className="font-bold">Renewal Date:</span> {u.renewaldate}</p>

              {/* Status Badge */}
              <p>
               <span
  className={`px-3 py-1 text-sm font-semibold rounded-full
    ${
      u.renewalstatus === "Still Alive"
        ? "bg-green-100 text-green-700"
        : u.renewalstatus === "Expired"
        ? "bg-red-100 text-red-700"
        : "bg-yellow-100 text-yellow-700"
    }
  `}
>
  {u.renewalstatus}
</span>

              </p>
            </div>
          </div>
        ))}

        {/* No Data Found */}
        {renewalpensionlist.length === 0 && (
          <div className="col-span-full text-center text-gray-500 text-lg py-10">
            ❌ No Renewal Pension Records Found
          </div>
        )}
      </div>
    </div>
  </>
)
 }
