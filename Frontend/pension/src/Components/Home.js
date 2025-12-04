import { Link } from "react-router-dom";
import Navbarss from "./Navbarss";

export default function Home() {
  return (
    <>
      <Navbarss />

      {/* Hero Section with Background Image */}
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&w=1600')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10 max-w-3xl text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-xl">
            Welcome to the Pension Portal
          </h1>

          <p className="text-lg text-gray-200 mt-4 max-w-xl mx-auto">
            A seamless and user-friendly platform to apply, renew, and track
            pension services for senior citizens.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <button className="px-7 py-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 hover:scale-105 transition-all duration-300">
            <Link to="/Register">  Apply for Pension </Link>
            </button>

            <button className="px-7 py-3 bg-white border border-indigo-400 text-indigo-700 rounded-xl shadow-lg hover:bg-indigo-50 hover:scale-105 transition-all duration-300">
              <Link to="/Login"> Check Status </Link>
            </button>
          </div>
        </div>
      </div>

      {/* Divider Section */}
      <div className="bg-gradient-to-r from-indigo-100 to-blue-50 py-10 text-center shadow-inner">
        <h2 className="text-3xl font-bold text-gray-800">
          Empowering Senior Citizens with Better Pension Services
        </h2>
        <p className="text-gray-600 mt-2">
          Transparency • Accessibility • Support • Dignity
        </p>
      </div>

      {/* Gallery Section */}
      <div className="px-6 py-16 bg-white">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-4 relative inline-block mx-auto">
          Pension Awareness Gallery
        </h2>

        <p className="text-center text-gray-600 mb-10">
          A glimpse into pension awareness, support programs, and community
          activities.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-7xl mx-auto">

          {/* Image 1 */}
          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://www.shutterstock.com/image-photo/bag-money-word-pension-calculator-260nw-1262262487.jpg"
              alt="Pension Image 1"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Image 2 */}
          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://media.licdn.com/dms/image/v2/D5612AQHLNtzvfKVlSA/article-cover_image-shrink_720_1280/B56Zg3eIWIH0AU-/0/1753277304384?e=2147483647&v=beta&t=OWaMCtJqh1nzZxWhhYG64IMWrtNoBzs1l54FPJTfn84"
              alt="Pension Image 2"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Image 3 */}
          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://cdn.pixabay.com/photo/2024/08/17/10/10/coins-8975531_1280.jpg"
              alt="Pension Image 3"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Image 4 */}
          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://www.timesbull.com/wp-content/uploads/2024/09/Disabled-Pension-Scheme-2024-1-jpeg.webp"
              alt="Pension Image 4"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Image 5 */}
          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://imgeng.jagran.com/images/2022/apr/PENSION1651315314220.jpg"
              alt="Pension Image 5"
              className="w-full h-56 object-cover"
            />
          </div>

          {/* Image 6 */}
          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
            <img
              src="https://img.etimg.com/thumb/width-1600,height-900,imgsize-1215150,resizemode-75,msid-74847650/wealth/personal-finance-news/elderly-differently-abled-widows-to-get-3-months-pension-in-advance.jpg"
              alt="Pension Image 6"
              className="w-full h-56 object-cover"
            />
          </div>

        </div>
      </div>
    </>
  );
}
