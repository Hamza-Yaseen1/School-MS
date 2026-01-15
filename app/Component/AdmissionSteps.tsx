export default function AdmissionSteps() {
  const steps = [
    {
      title: "Apply Online",
      description: "Fill out the admission form with student details and submit documents online.",
    },
    {
      title: "Review by School",
      description: "Our staff will verify details and contact you for any clarification.",
    },
    {
      title: "Confirmation",
      description: "Receive confirmation and start your child's journey with us.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-sm font-medium text-amber-600">Admission Process</span>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
          Easy 3-Step Admission
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Our admission process is simple, fast, and transparent for parents.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border border-gray-200 bg-gray-50 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-600 text-white text-lg font-bold mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{step.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
