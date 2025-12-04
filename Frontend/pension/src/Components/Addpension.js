import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addcity() {
  const [pensionname, setPensionname] = useState("");
  const [pensionlist, setPensionlist] = useState([]);
  const [hideform, setHideform] = useState(false);
  const [description, setDescription] = useState('');
  const [deptlist, setDeptlist] = useState([]);
  const[selecteddept,setSelecteddept]=useState('');

  useEffect(() => {
    displayallpension();
    displayalldepartments();
  }, []);


  function displayalldepartments() {
    axios
      .get("http://localhost:8080/displayalldepartments")
      .then((res) => {
        setDeptlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function addpension(e) {
    e.preventDefault();
    if (pensionname.trim() === "") {
      toast.warning("Pension name cannot be empty!");
      return;
    }

    const obj = { pensionname, description,selecteddept };

    axios
      .post(`http://localhost:8080/addpension/${selecteddept}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
        setHideform(true);
        displayallpension();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function clearAll() {
    setPensionname("");
    setDescription("");
    setSelecteddept("");
  }

  function displayallpension() 
  {
    axios
      .get("http://localhost:8080/displayallpension")
      .then((res) => {
        setPensionlist(res.data);
        setHideform(true);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <div className="py-10 px-4">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-lg shadow-lg mb-8">
          <h1 className="text-3xl font-bold">Manage Pension</h1>
          <p className="opacity-80 text-sm mt-1">Add and view all available pension.</p>
        </div>

        {/* Layout: Form + Table */}
        <div className="">

          {/* Left — Add Pension Form */}
          <div className="bg-white shadow-xl p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Pension</h2>

            <form onSubmit={addpension}>
   
               <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Department
              </label>

           <select value={selecteddept} onChange={(e)=>setSelecteddept(e.target.value)}
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              >
                <option>--Choose Options--</option>
                {
                  deptlist.map((item)=>(
                    <option value={item.deptid}>{item.deptid}-{item.deptname}</option>
                  ))
                }
                </select>


              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pension Name
              </label>

              <input
                type="text"
                value={pensionname}
                onChange={(e) => setPensionname(e.target.value)}
                placeholder="Enter city name"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>

              <textarea
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter Description"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />


              <button
                type="submit"
                className="px-5 py-2 me-3 bg-blue-600 hover:bg-blue-700 transition rounded-md text-white font-semibold shadow"
              >
                Add Pension +
              </button>

              <button
                type="button"
                className="px-5 py-2 bg-green-600 hover:bg-green-700 transition rounded-md text-white font-semibold shadow"
                onClick={displayallpension}
              >
                Show Pension
              </button>
            </form>
          </div><br></br>


          {/* Right — Pension List Table */}
          {hideform && (
            <div className="bg-white shadow-xl p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Pension List</h2>

              <div className="overflow-x-auto rounded-md border border-gray-200">
                <table className="min-w-full text-sm text-gray-700">
                  <thead className="bg-indigo-600 text-white text-left text-sm">
                    <tr>
                      <th className="px-4 py-2">Pension ID</th>
                      <th className="px-4 py-2">Pension Name</th>
                      <th className="px-4 py-2">Description</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pensionlist.length > 0 ? (
                      pensionlist.map((item, index) => (
                        <tr
                          key={index}
                          className="border-b hover:bg-indigo-50 transition"
                        >
                          <td className="px-4 py-2">{item.pensionid}</td>
                          <td className="px-4 py-2">{item.pensionname}</td>
                          <td className="px-4 py-2">{item.description}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="2"
                          className="text-center py-4 text-gray-500"
                        >
                          No Pension added yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
