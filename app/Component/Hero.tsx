export default function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <span className="inline-block mb-4 rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-700">
              Smart School Solution
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Manage Your School  
              <span className="text-[#f59e0b]"> Smarter</span>, Faster & Easier
            </h1>

            <p className="mt-6 text-gray-600 text-lg">
              A complete school management system to handle admissions,
              students, fees, teachers, and reports — all in one secure
              platform.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/admission"
                className="rounded-full bg-[#f59e0b] px-6 py-3 text-white font-medium hover:opacity-90 transition"
              >
                Apply for Admission
              </a>

              <a
                href="/about"
                className="rounded-full border border-gray-300 px-6 py-3 text-gray-700 font-medium hover:bg-gray-100 transition"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden md:flex justify-center">
            <div className="relative">
              <div className="absolute -top-6 -left-6 h-40 w-40 rounded-full bg-amber-100"></div>
              <div className="relative z-10 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  School Dashboard
                </h3>

                <ul className="space-y-3 text-gray-600 text-sm">
                  <li>✔ Student Records</li>
                  <li>✔ Fee Management</li>
                  <li>✔ Teacher Profiles</li>
                  <li>✔ Attendance Tracking</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
