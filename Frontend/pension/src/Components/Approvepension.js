import axios from "axios";
import { useEffect, useState } from "react"
import { toast } from "react-toastify";

export default function Approvepension()
 {
  const[appliedpensionlist,setAppliedpensionlist]=useState([]);
  const offclid=sessionStorage.getItem('offclid');

  useEffect(()=>{
    getofficials();
  },[])

  function getofficials()
  {
       axios
      .get(`http://localhost:8080/getofficials/${offclid}`)
      .then((res) => {
        const info=res.data;
       const id=info.department2.deptid;
       getappliedpension(id);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function getappliedpension(id)
  {
      axios
      .get(`http://localhost:8080/getappliedpension/${id}`)
      .then((res) => {
        setAppliedpensionlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function approvepension(pid)
  {
      axios
      .put(`http://localhost:8080/approvepension/${pid}`)
      .then((res) => {
        toast.success(res.data);
        // getofficials(); // refresh list
      })
      .catch((err) => toast.error(err.response?.data));
  }


   // Reject Function
  function rejectpension(pid) {
    axios
      .put(`http://localhost:8080/rejectpension/${pid}`)
      .then((res) => {
        toast.success(res.data);
        //getofficials(); // refresh list
      })
      .catch((err) => toast.error(err.response?.data));
  }



  return (
    <>
      
    <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-wide">
      Approve/Reject Pension  
    </h2>

    {appliedpensionlist.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {appliedpensionlist.map((item, index) => (
          <div
            key={index}
            className="relative border border-gray-300 rounded-2xl shadow-xl p-6 bg-white 
                       hover:shadow-2xl transition-all duration-500 
                       hover:-translate-y-2 group"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(245,245,255,0.8))",
            }}
          >
            {/* Top Badge */}
            <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow">
              ID : {item.appliedpensionid}
            </div>

            {/* Image */}
            <div className="flex justify-center">
              {item.pic ? (
                <img
                  src={item.pic}
                  alt="Profile"
                  className="w-32 h-32 object-cover rounded-full shadow-lg border-4 border-white 
                             group-hover:scale-105 transition-all duration-300"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-4xl">
                  👤
                </div>
              )}
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold text-red-700 text-center mt-4">
          {item.user1?.username}
            </h3>

            <p className="text-sm text-gray-600 mt-2 text-center">
              <span className="font-semibold">Age:</span> {item.age}
            </p>

             <p className="text-sm text-gray-600 mt-1 text-center">
              <span className="font-semibold">Aadharcardno:</span> {item.aadharcardno}
            </p>

             <p className="text-sm text-gray-600 mt-1 text-center">
              <span className="font-semibold">Address:</span> {item.address}
            </p>

            <p className="text-sm text-gray-600 mt-1 text-center">
              <span className="font-semibold">Phone:</span> {item.phoneno}
            </p>

            <p className="text-sm text-gray-600 mt-1 text-center">
              <span className="font-semibold">Email:</span> {item.user1?.emailid}
            </p>

             <p className="text-sm text-gray-600 mt-1 text-center">
              <span className="font-semibold">Status:</span> {item.status}
            </p>

            {/* City + Department */}
            <div className="mt-4 flex justify-center gap-2 flex-wrap">
              <span className="bg-indigo-100 text-indigo-600 px-3 py-1 text-xs rounded-full font-medium shadow">
                Category: {item.category1?.category}
              </span>
              {/* <span className="bg-green-100 text-green-600 px-3 py-1 text-xs rounded-full font-medium shadow">
                Department : {item.category1?.department3?.[0]?.deptname}
              </span> */}
            </div>

            {/* Document Preview */}
{item.doc && (
  <div className="mt-4 text-center">
    <h4 className="text-md font-semibold text-gray-700 mb-2">Document:</h4>

    {/* If document is a PDF */}
    {item.doc.startsWith("data:application/pdf") ? (
      <iframe
        src={item.doc}
        className="w-full h-60 border rounded-lg shadow"
        title="PDF Preview"
      ></iframe>
    ) : (
      /* If document is an image */
      <img
        src={item.doc}
        alt="Document"
        className="w-40 mx-auto border rounded-lg shadow"
      />
    )}

    {/* Download Button */}
    <a
      href={item.doc}
      download={`document_${item.appliedpensionid}`}
      className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
    >
      Download Document
    </a>
  </div>
)}

             {/* Buttons */}
                <div className="mt-5 flex justify-center gap-4">
                  {item.status==="Applied" && (
                  <>
                  <button
                    onClick={() => approvepension(item.appliedpensionid)}
                    className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg shadow-md transition-all"
                  >
                    Approve
                  </button>
                  
                  <button
                     onClick={() => rejectpension(item.appliedpensionid)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md transition-all"
                  >
                    Reject
                  </button>
                    </>
                      )}

                      {item.status==="Approved" &&(
                     <button
                     onClick={() => rejectpension(item.appliedpensionid)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md transition-all"
                  >
                    Reject
                  </button>
                    )}
              

                    {item.status==="Rejected" &&(
                      <button
                     onClick={() => approvepension(item.appliedpensionid)}
                    className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg shadow-md transition-all"
                  >
                    Approved
                  </button>
                        )}
                </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-6 text-gray-500 text-lg">
        No Officials added yet.
      </div>
    )}

    
    </>
  )
}
