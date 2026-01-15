"use client";

import React, { useState } from "react";

export default function AdmissionPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    class: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted! You can connect this to Firebase or API next.");
  };

  const steps = [
    {
      title: "Apply Online",
      desc: "Fill out the form with student details and submit documents online."
    },
    {
      title: "Review by School",
      desc: "Our staff will verify details and contact you for any clarification."
    },
    {
      title: "Confirmation",
      desc: "Receive confirmation and start your child's journey with us."
    },
  ];

  return (
    <main className="bg-gray-50">

      {/* Hero Banner */}
      <section className="bg-amber-500 text-white py-32 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold">Admission at SchoolSys</h1>
          <p className="mt-6 text-lg md:text-xl text-gray-100">
            Simple, fast, and transparent admission process for parents and students.
          </p>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">3 Easy Steps</h2>
          <p className="mt-4 text-gray-600">
            Follow these simple steps to get your child enrolled in our school.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((step, idx) => (
            <div key={idx} className="p-6 bg-white rounded-3xl border border-gray-200 hover:shadow-lg transition text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-500 text-white text-lg font-bold mb-4">
                {idx + 1}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{step.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Admission Form */}
      <section className="max-w-4xl mx-auto px-6 py-20 bg-white rounded-3xl shadow-lg -mt-12 relative z-10">
        <h2 className="text-3xl font-bold text-gray-900 text-center">Apply Now</h2>
        <p className="mt-2 text-gray-600 text-center mb-10">
          Fill out the form below and our staff will contact you shortly.
        </p>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Student Name"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none"
              required
            />
            <input
              type="text"
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              placeholder="Parent Name"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none"
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none"
              required
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none"
              required
            />
          </div>

          {/* <select
            name="class"
            value={formData.class}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none"
            required
          >
            <option value="">Select Class</option>
            <option value="1">Class 1</option>
            <option value="2">Class 2</option>
            <option value="3">Class 3</option>
            <option value="4">Class 4</option>
            <option value="5">Class 5</option>
            <option value="6">Class 6</option>
            <option value="7">Class 7</option>
            <option value="8">Class 8</option>
            <option value="9">Class 9</option>
            <option value="10">Class 10</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select> */}
<div className="relative group">
  <select
    name="class"
    value={formData.class}
    onChange={handleChange}
    className="w-full p-4 bg-white text-gray-700 rounded-xl border-2 border-gray-100 
               appearance-none cursor-pointer transition-all duration-300
               focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 focus:outline-none
               hover:border-gray-300 pr-12 shadow-sm"
    required
  >
    <option value="" disabled className="text-gray-400">Select Class</option>
    {[...Array(12)].map((_, i) => (
      <option key={i + 1} value={i + 1} className="py-2 text-gray-800">
        Class {i + 1}
      </option>
    ))}
  </select>
  
  {/* Custom Arrow Icon */}
  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-amber-500 transition-colors">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </div>
</div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Additional Information (optional)"
            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none"
            rows={4}
          />

          <button
            type="submit"
            className="bg-amber-500 text-white font-semibold px-8 py-4 rounded-full hover:shadow-lg transition w-full"
          >
            Submit Application
          </button>
        </form>
      </section>

      {/* CTA Banner */}
      <section className="bg-amber-500 text-white py-20 text-center mt-12 rounded-t-3xl">
        <h2 className="text-3xl md:text-4xl font-bold">Have Questions?</h2>
        <p className="mt-4 text-lg">Contact our admission team for guidance and support.</p>
        <button className="mt-8 bg-white text-amber-500 font-semibold px-8 py-3 rounded-full hover:shadow-lg transition">
          Contact Us
        </button>
      </section>

    </main>
  );
}
