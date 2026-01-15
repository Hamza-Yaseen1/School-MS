export default function WhyChooseUs() {
  const points = [
    "10+ Years of Excellence",
    "Experienced Teachers",
    "Digital Student Records",
    "Secure & Reliable System",
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-sm font-medium text-amber-600">Why Choose Us</span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
          Trusted by Parents & Schools
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          We provide a safe, digital, and efficient school management system that parents love.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold text-gray-800">{point}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
