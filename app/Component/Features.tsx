export default function Features() {
  return (
    <section className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-medium text-amber-600">
            Core Features
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
            Everything Your School Needs
          </h2>
          <p className="mt-4 text-gray-600">
            Manage your school operations efficiently with our easy-to-use
            digital system.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          
          <div className="rounded-2xl bg-white p-6 border border-gray-200 hover:shadow-sm transition">
            <h3 className="text-lg font-semibold text-gray-800">
              Student Management
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Maintain complete student profiles, classes, and records in one place.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 border border-gray-200 hover:shadow-sm transition">
            <h3 className="text-lg font-semibold text-gray-800">
              Fee Tracking
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Track monthly fees, pending payments, and generate reports easily.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 border border-gray-200 hover:shadow-sm transition">
            <h3 className="text-lg font-semibold text-gray-800">
              Teacher Records
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Store teacher profiles, subjects, and assignments securely.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 border border-gray-200 hover:shadow-sm transition">
            <h3 className="text-lg font-semibold text-gray-800">
              Attendance System
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Mark and manage daily attendance digitally with accuracy.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
