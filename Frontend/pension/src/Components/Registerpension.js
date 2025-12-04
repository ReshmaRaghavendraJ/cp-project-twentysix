import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export default function Registerpension() {
  const [aadharcardno, setAadharcardno] = useState("");
  const [address, setAddress] = useState("");
  const [age, setAge] = useState("");
  const [dob, setDob] = useState("");
  const [doc, setDoc] = useState("");
  const [gender, setGender] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [pic, setPic] = useState("");
  const usrid=sessionStorage.getItem('usrid');
  const[selectedcategory,setSelectedcategory]=useState('');
  const[selectedpension,setSelectedpension]=useState('');
  const[categorylist,setCategorylist]=useState([]);
  const[pensionlist,setPensionlist]=useState([]);

  useEffect(()=>{
    displayallcategory();
    displayallpension();
  },[])

  function appliedpension(e) {
    e.preventDefault();

    const obj = {
      aadharcardno,
      age,
      address,
      dob,
      doc,
      gender,
      phoneno,
      pic,
    };

    axios
      .post(`http://localhost:8080/appliedpension/${usrid}/${selectedcategory}/${selectedpension}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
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


  function displayallpension()
  {
      axios
      .get("http://localhost:8080/displayallpension")
      .then((res) => {
        setPensionlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  function clearAll() {
    setAge("");
    setDob("");
    setAddress("");
    setAadharcardno("");
    setDoc("");
    setGender("");
    setPhoneno("");
    setPic("");
    setSelectedcategory("");
    setSelectedpension("");
  }

  const Image = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPic(reader.result);
    };
  };

  const upload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setDoc(reader.result);
    };
  };

  return (
    <>
      <div class="flex justify-center items-center my-10 px-4">
        <div class="w-full bg-white shadow-xl p-6 rounded-xl border border-gray-200 hover:shadow-2xl transition-all duration-300">
           <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-lg shadow-lg mb-8">
          <h1 className="text-3xl font-bold">  Apply for Pension</h1>
          <p className="opacity-80 text-sm mt-1">Apply for Pension.</p>
        </div>

          <form onSubmit={appliedpension}>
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
                Select Pension
              </label>

              <select value={selectedpension} onChange={(e)=>setSelectedpension(e.target.value)}
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring-blue-400 px-4 py-2 rounded-md mb-4 transition-all"
              >
                <option>--Choose Options--</option>
                {
                  pensionlist.map((item)=>(
                    <option value={item.pensionid}>{item.pensionid}-{item.pensionname}</option>
                  ))
                }
                </select>



            {/* Aadharcard */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Aadharcard No
              </label>
              <input
                type="text"
                value={aadharcardno}
                onChange={(e) => setAadharcardno(e.target.value)}
                class="block w-full border border-blue-500 px-3 py-2 rounded-lg mt-2"
              />
            </div>

            {/* Address */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Address
              </label>
              <textarea
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                class="block w-full border border-blue-500 px-3 py-2 rounded-lg mt-2"
              />
            </div>

            {/* Age */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Age
              </label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                class="block w-full border border-blue-500 px-3 py-2 rounded-lg mt-2"
              />
            </div>

            {/* Phone */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Phone No
              </label>
              <input
                type="text"
                value={phoneno}
                onChange={(e) => setPhoneno(e.target.value)}
                class="block w-full border border-blue-500 px-3 py-2 rounded-lg mt-2"
              />
            </div>

            {/* Gender */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Gender
              </label>

              <div class="flex items-center gap-6 mt-2">
                <label class="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    onChange={(e) => setGender(e.target.value)}
                    class="h-4 w-4 text-blue-600"
                  />
                  <span class="text-gray-700 dark:text-gray-300">Female</span>
                </label>

                <label class="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    onChange={(e) => setGender(e.target.value)}
                    class="h-4 w-4 text-blue-600"
                  />
                  <span class="text-gray-700 dark:text-gray-300">Male</span>
                </label>
              </div>
            </div>

            {/* DOB */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                DOB
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                class="block w-full border border-blue-500 px-3 py-2 rounded-lg mt-2"
              />
            </div>

            {/* Image Upload */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Upload Your Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={Image}
                class="block w-full mt-2"
              />
            </div>

            {/* Document Upload */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Upload Document
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={upload}
                class="block w-full mt-2"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              class="w-full mt-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-lg 
                     shadow-md hover:shadow-lg transition-all"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
