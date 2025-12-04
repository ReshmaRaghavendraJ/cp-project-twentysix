import Navbarss from "./Navbarss";

export default function Contact() {
  return (
    <>
      <Navbarss />

      {/* Header Section with Background */}
      <div
        className="w-full h-72 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-6">
          <h1 className="text-4xl font-bold drop-shadow-lg">
            Get in Touch With Us
          </h1>
          <p className="text-lg mt-2 opacity-90 max-w-2xl">
            We are here to help you with pension services, support, and
            information. Connect with us anytime.
          </p>
        </div>
      </div>

      {/* Contact Info Section */}
      <div className="w-full py-12 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">

          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-2">📍 Office Address</h2>
            <p className="text-gray-700">
              Pension Office, Main Street,<br />
              Mysuru, Karnataka – 570001
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-2">📞 Phone</h2>
            <p className="text-gray-700">+91 98765 43210</p>
            <p className="text-gray-700">+91 91234 56789</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-2">📧 Email</h2>
            <p className="text-gray-700">support@pensionservice.in</p>
            <p className="text-gray-700">helpdesk@pension.in</p>
          </div>

        </div>

        {/* Additional message */}
        <div className="max-w-3xl mx-auto mt-12 text-center">
          <h2 className="text-2xl font-bold mb-3">We Value Your Feedback ❤️</h2>
          <p className="text-gray-700 text-lg">
            Our team is committed to providing the best support for all pension beneficiaries.
          </p>
        </div>
      </div>
    </>
  );
}
