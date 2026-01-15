export default function Stats() {
  const stats = [
    { label: "Students", value: "1,200+" },
    { label: "Teachers", value: "60+" },
    { label: "Digital Fees Managed", value: "100%" },
    { label: "Years of Excellence", value: "10+" },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-sm font-medium text-amber-600">School Highlights</span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
          Our Achievements
        </h2>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="p-6 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-lg transition">
              <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
              <p className="mt-2 text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
