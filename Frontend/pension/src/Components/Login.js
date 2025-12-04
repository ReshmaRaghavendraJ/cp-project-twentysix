import { Link, useNavigate } from "react-router-dom";
import Navbarss from "./Navbarss";
import { useState } from "react";
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Login() {
  const usertypes = ["Admin", "Govtofficals","User"];
  const [selecteduser, setSelecteduser] = useState('');
  const [emailid, setEmailid] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handlelogincheck(e) {
    e.preventDefault(); // stop page reload

    if (selecteduser === "Admin" || selecteduser === "admin") {
      axios
        .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem('admnid', res.data.adminid);
          navigate("/Admindashboard");
        })
        .catch((err) => {
          toast.error(err.response.data);
        });
    }
     if (selecteduser === "Govtofficals" || selecteduser === "govtofficals") {
      axios
        .get(`http://localhost:8080/govtofficialslogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem('offclid', res.data.officialsid);
          navigate("/Govtofficialdashboard");
        })
        .catch((err) => {
          toast.error(err.response.data);
        });
    }
    if (selecteduser === "User" || selecteduser === "user") {
      axios
        .get(`http://localhost:8080/userlogincheck/${emailid}/${password}`)
        .then((res) => {
          sessionStorage.setItem('usrid', res.data.userid);
          navigate("/Userdashboard");
        })
        .catch((err) => {
          toast.error(err.response.data);
        });
    }
  }

  return (
    <>
      <Navbarss />

      <div className="bg-yellow-100 flex justify-center items-center min-h-screen">
        <div className="w-1/2 h-screen hidden lg:block m-11">
          <img 
            src="https://blueprintdiaries.com/wp-content/uploads/2025/03/Untitled-design-2025-03-31T160609.609.jpg" 
            alt="Placeholder" 
            className="object-cover w-full h-full"
          />
        </div>

        <div className="lg:p-36 md:p-52 sm:20 p-8 w-full lg:w-1/2">
          <h1 className="text-3xl text-center font-extrabold mb-4 text-amber-700">Login Page</h1>

          <form onSubmit={handlelogincheck}>
            <div className="mb-4 bg-yellow-100">
              <label htmlFor="usertype" className="block text-gray-600">Select User Type</label>
              <select
                id="usertype"
                value={selecteduser}
                onChange={(e) => setSelecteduser(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
              >
                <option value="">--Choose Options--</option>
                {usertypes.map((item, index) => (
                  <option key={index} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="mb-4 bg-yellow-100">
              <label htmlFor="emailid" className="block text-gray-600">Email</label>
              <input
                type="text"
                id="emailid"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
                placeholder="example@gmail.com"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="block text-gray-800">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500"
                autoComplete="off"
                placeholder="*****"
              />
            </div>

            <button
            type="submit"
              className="bg-yellow-600 hover:bg-yellow-800 text-white font-semibold rounded-md py-2 px-4 w-full"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-green-700 text-center font-bold">
            <Link to="/Register" className="hover:underline">Sign up Here</Link>
          </div>
        </div>
      </div>
    </>
  );
}
