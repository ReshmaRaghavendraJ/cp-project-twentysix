import Navbarss from "./Navbarss";

export default function About() {
  return (
    <>
      <Navbarss />

      <div
        className="relative w-full h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/6476267/pexels-photo-6476267.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-6">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            About Pension Management System
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed drop-shadow-md">
            Our Pension Management System is designed to simplify the entire
            pension lifecycle — from application, verification, renewal, and 
            tracking. With seamless digital processes, beneficiaries can access 
            information easily and officials can manage records efficiently.
          </p>

          <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-semibold shadow-lg transition-all">
            Learn More
          </button>
        </div>
      </div>
    </>
  );
}
