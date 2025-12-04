import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Adddepartments() {
  const [deptname, setDeptname] = useState("");
  const [deptlist, setDeptlist] = useState([]);
  const [hideform, setHideform] = useState(false);
  const[description,setDescription]=useState('');
  const[categorylist,setCategorylist]=useState([]);
  const[selectedcategory,setSelectedcategory]=useState('');

  useEffect(() => {
    displayalldepartments();
    displayallcategory();
  }, []);

  function adddepartment(e) {
    e.preventDefault();
    if (deptname.trim() === "") {
      toast.warning("Department name cannot be empty!");
      return;
    }

    const obj = { deptname,description,selectedcategory };

    axios
      .post(`http://localhost:8080/adddepartment/${selectedcategory}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
        setHideform(true);
        displayalldepartments();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function clearAll() {
    setDeptname("");
    setDescription("");
    setSelectedcategory("");
  }

  function displayalldepartments() {
    axios
      .get("http://localhost:8080/displayalldepartments")
      .then((res) => {
        setDeptlist(res.data);
        setHideform(true);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


    function displayallcategory()
  {
      axios
      .get("http://localhost:8080/displayallcategory")
      .then((res) => {
        setCategorylist(res.data);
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
          <h1 className="text-3xl font-bold">Manage Department</h1>
          <p className="opacity-80 text-sm mt-1">Add and view all available Department.</p>
        </div>

        {/* Layout: Form + Table */}
        <div className="">

          {/* Left — Add Department Form */}
          <div className=" bg-white shadow-xl p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Department</h2>

            <form onSubmit={adddepartment}>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Category
              </label>

              <select value={selectedcategory} onChange={(e)=>setSelectedcategory(e.target.value)}
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              >
                <option>--Choose Options--</option>
                {
                  categorylist.map((item)=>(
                    <option value={item.categoryid}>{item.categoryid}-{item.category}</option>
                  ))
                }
                </select>


              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department Name
              </label>

              <input
                type="text"
                value={deptname}
                onChange={(e) => setDeptname(e.target.value)}
                placeholder="Enter Department name"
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
                Add Department
              </button>

                <button
                type="button"
                className="px-5 py-2 bg-green-600 hover:bg-green-700 transition rounded-md text-white font-semibold shadow"
              onClick={displayalldepartments}
              >
                Show Department
              </button>
            </form>
          </div><br></br>

          {/* Right — Department List Table */}
          {hideform && (
            <div className="bg-white shadow-xl p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Department List</h2>

              <div className="overflow-x-auto rounded-md border border-gray-200">
                <table className="min-w-full text-sm text-gray-700">
                  <thead className="bg-indigo-600 text-white text-left text-sm">
                    <tr>
                      <th className="px-4 py-2">Department ID</th>
                      <th className="px-4 py-2">Department Name</th>
                       <th className="px-4 py-2">Description</th>
                      <th className="px-4 py-2">Category</th>
                    </tr>
                  </thead>

                  <tbody>
                    {deptlist.length > 0 ? (
                      deptlist.map((item, index) => (
                        <tr
                          key={index}
                          className="border-b hover:bg-indigo-50 transition"
                        >
                          <td className="px-4 py-2">{item.deptid}</td>
                          <td className="px-4 py-2">{item.deptname}</td>
                          <td className="px-4 py-2">{item.description}</td>
                          <td className="px-4 py-2">{item.category2?.category}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="2"
                          className="text-center py-4 text-gray-500"
                        >
                          No Department added yet.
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
