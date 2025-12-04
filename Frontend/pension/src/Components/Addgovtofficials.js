import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addgovtofficials()
 {
  const [name, setName] = useState("");
  const [deptlist, setDeptlist] = useState([]);
  const [citylist, setCitylist] = useState([]);
  const[govtlist,setGovtlist]=useState([]);
  const [hideform, setHideform] = useState(false);
  const[age,setAge]=useState('');
  const[phoneno,setPhoneno]=useState('');
  const[pic,setPic]=useState('');
  const[emailid,setEmailid]=useState('');
  const[selectedcity,setSelectedcity]=useState('');
  const[selecteddept,setSelecteddept]=useState('');


  useEffect(() => {
    displayallgovtofficials();
    displayallcity();
    displayalldepartments();
  }, []);

  function addgovtofficials(e) {
    e.preventDefault();
    if (name.trim() === "") {
      toast.warning("name cannot be empty!");
      return;
    }

    const obj = { name,age,phoneno,pic,emailid,selectedcity,selecteddept};

    axios
      .post(`http://localhost:8080/addgovtofficials/${selectedcity}/${selecteddept}`, obj)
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
    setAge("");
    setEmailid("");
    setName("");
    setPhoneno("");
    setPic("");
    setSelectedcity("");
    setSelecteddept("");
  }

  function displayallgovtofficials()  /* Display All Govt Officials */
  {
    axios
      .get("http://localhost:8080/displayallgovtofficials")
      .then((res) => {
        setGovtlist(res.data);
        setHideform(true);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  function displayallcity()  /* Display All City */
  {
      axios
      .get("http://localhost:8080/displayallcity")
      .then((res) => {
        setCitylist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


   function displayalldepartments() /* Display All Departments */
  {
      axios
      .get("http://localhost:8080/displayalldepartments")
      .then((res) => {
        setDeptlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


     const Image = (e) => {
    const file = e.target.files[0];
    setPic(file); // Keep the file object for upload
    const reader=new FileReader();
  reader.readAsDataURL(file);
  reader.onload=()=>{
    setPic(reader.result);
  }; 
};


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

            <form onSubmit={addgovtofficials}>

               <label className="block text-sm font-medium text-gray-700 mb-2">
                Select City
              </label>

              <select value={selectedcity} onChange={(e)=>setSelectedcity(e.target.value)}
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              >
                <option>--Choose Options--</option>
                {
                  citylist.map((item)=>(
                    <option value={item.cityid}>{item.cityid}-{item.cityname}</option>
                  ))
                }
                </select>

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
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />


                <label className="block text-sm font-medium text-gray-700 mb-2">
                Age
              </label>

              <input type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter Age"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />

                <label className="block text-sm font-medium text-gray-700 mb-2">
                Phoneno
              </label>

              <input
                type="text"
                value={phoneno}
                onChange={(e) => setPhoneno(e.target.value)}
                placeholder="Enter Phoneno"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />


            <label className="block text-sm font-medium text-gray-700 mb-2">
                Emailid
              </label>

              <input
                type="text"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                placeholder="Enter Emailid"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Photo
              </label>

              <input type="file"
               accept="image/*"
                onChange={Image}
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              />
             
              <button
                type="submit"
                className="px-5 py-2 me-3 bg-blue-600 hover:bg-blue-700 transition rounded-md text-white font-semibold shadow"
              >
                Add Government Officials
              </button>

                <button
                type="button"
                className="px-5 py-2 bg-green-600 hover:bg-green-700 transition rounded-md text-white font-semibold shadow"
              onClick={displayallgovtofficials}
              >
                Show Govt Officials
              </button>
            </form>
          </div><br></br>

          {/* Right — Govt Officials List Table */}
       {hideform && (
  <div className="bg-white shadow-xl p-8 rounded-2xl border border-gray-200 backdrop-blur-lg hover:shadow-2xl transition-all duration-300">
    <h2 className="text-3xl font-bold text-gray-800 mb-6 tracking-wide">
      👥 Government Officials
    </h2>

    {govtlist.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {govtlist.map((item, index) => (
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
              ID : {item.officialsid}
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
            <h3 className="text-xl font-bold text-gray-900 text-center mt-4">
              {item.name}
            </h3>

            <p className="text-sm text-gray-600 mt-2 text-center">
              <span className="font-semibold">Age:</span> {item.age}
            </p>

            <p className="text-sm text-gray-600 mt-1 text-center">
              <span className="font-semibold">Phone:</span> {item.phoneno}
            </p>

            <p className="text-sm text-gray-600 mt-1 text-center">
              <span className="font-semibold">Email:</span> {item.emailid}
            </p>

            {/* City + Department */}
            <div className="mt-4 flex justify-center gap-2 flex-wrap">
              <span className="bg-indigo-100 text-indigo-600 px-3 py-1 text-xs rounded-full font-medium shadow">
                City: {item.city1?.cityname}
              </span>
              <span className="bg-green-100 text-green-600 px-3 py-1 text-xs rounded-full font-medium shadow">
                Dept : {item.department2?.deptname}
              </span>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-6 text-gray-500 text-lg">
        No Officials added yet.
      </div>
    )}
  </div>
)}

        </div>
      </div>
    </div>
  );
}
