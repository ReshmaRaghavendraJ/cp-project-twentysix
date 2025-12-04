import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addcity() {
  const [cityname, setCityname] = useState("");
  const [citylist, setCitylist] = useState([]);
  const [hideform, setHideform] = useState(false);

  useEffect(() => {
    displayallcity();
  }, []);

  function addcity(e) {
    e.preventDefault();
    if (cityname.trim() === "") {
      toast.warning("City name cannot be empty!");
      return;
    }

    const obj = { cityname };

    axios
      .post("http://localhost:8080/addcity", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
        setHideform(true);
        displayallcity();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function clearAll() {
    setCityname("");
  }

  function displayallcity() {
    axios
      .get("http://localhost:8080/displayallcity")
      .then((res) => {
        setCitylist(res.data);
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
          <h1 className="text-3xl font-bold">Manage Cities</h1>
          <p className="opacity-80 text-sm mt-1">Add and view all available cities.</p>
        </div>

        {/* Layout: Form + Table */}
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Left — Add City Form */}
          <div className="flex-1 bg-white shadow-xl p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Add City</h2>

            <form onSubmit={addcity}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City Name
              </label>

              <input
                type="text"
                value={cityname}
                onChange={(e) => setCityname(e.target.value)}
                placeholder="Enter city name"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />

              <button
                type="submit"
                className="px-5 py-2 me-3 bg-blue-600 hover:bg-blue-700 transition rounded-md text-white font-semibold shadow"
              >
                Add City +
              </button>

                <button
                type="button"
                className="px-5 py-2 bg-green-600 hover:bg-green-700 transition rounded-md text-white font-semibold shadow"
              onClick={displayallcity}
              >
                Show City
              </button>
            </form>
          </div>

          {/* Right — City List Table */}
          {hideform && (
            <div className="flex-1 bg-white shadow-xl p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">City List</h2>

              <div className="overflow-x-auto rounded-md border border-gray-200">
                <table className="min-w-full text-sm text-gray-700">
                  <thead className="bg-indigo-600 text-white text-left text-sm">
                    <tr>
                      <th className="px-4 py-2">City ID</th>
                      <th className="px-4 py-2">City Name</th>
                    </tr>
                  </thead>

                  <tbody>
                    {citylist.length > 0 ? (
                      citylist.map((item, index) => (
                        <tr
                          key={index}
                          className="border-b hover:bg-indigo-50 transition"
                        >
                          <td className="px-4 py-2">{item.cityid}</td>
                          <td className="px-4 py-2">{item.cityname}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="2"
                          className="text-center py-4 text-gray-500"
                        >
                          No cities added yet.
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
