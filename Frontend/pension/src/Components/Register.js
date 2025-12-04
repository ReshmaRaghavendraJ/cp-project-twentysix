import { useState } from "react";
import Navbarss from "./Navbarss";
import { toast } from "react-toastify";
import axios from "axios";

export default function Register() {
  const [username, setUsername] = useState("");
  const [emailid, setEmailid] = useState("");
  const [password, setPassword] = useState("");

  function userregister(e) {
    e.preventDefault(); // prevent page reload
    const obj = { username, emailid, password };

    axios
      .post("http://localhost:8080/userregister", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function clearAll()
  {
       setUsername("");
        setEmailid("");
        setPassword("");
  }
  return (
    <>
      <Navbarss />

      <div class="flex justify-center items-center my-10 px-4">
        <div class="w-full max-w-xl bg-white dark:bg-gray-800 shadow-xl border border-emerald-500 rounded-2xl p-8 transition-all hover:shadow-emerald-400">

          <h1 class="text-center text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mb-6 tracking-wide">
            Register User
          </h1>

          <form onSubmit={userregister}>
            {/* Username */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                User Name
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                class="block w-full border border-emerald-500 px-3 py-2 rounded-lg mt-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                       focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-sm"
              />
            </div>

            {/* Email */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Email ID
              </label>
              <input
                type="email"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                class="block w-full border border-emerald-500 px-3 py-2 rounded-lg mt-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                       focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-sm"
              />
            </div>

            {/* Password */}
            <div class="my-4">
              <label class="text-md font-semibold text-gray-700 dark:text-gray-300">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                class="block w-full border border-emerald-500 px-3 py-2 rounded-lg mt-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                       focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-sm"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              class="w-full mt-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg rounded-lg 
                     shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
