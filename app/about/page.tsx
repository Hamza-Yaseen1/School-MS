"use client";

import React from "react";
import { Users, BookOpen, ShieldCheck, Globe } from "lucide-react";

export default function AboutPage() {
  const highlights = [
    {
      icon: <Users className="w-8 h-8 text-amber-500" />,
      title: "Student Focused",
      desc: "We put students at the heart of everything we do, ensuring personalized learning."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-amber-500" />,
      title: "Innovative Learning",
      desc: "Our system empowers teachers with modern digital tools for efficient learning."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber-500" />,
      title: "Safe & Secure",
      desc: "Data privacy and safety are our top priorities for students and staff."
    },
    {
      icon: <Globe className="w-8 h-8 text-amber-500" />,
      title: "Global Standards",
      desc: "Our system is designed with best practices from schools worldwide."
    },
  ];

  return (
    <main className="bg-gray-50">

      {/* Hero Banner */}
      <section className="relative bg-amber-500 text-white py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">About SchoolSys</h1>
          <p className="mt-6 text-lg md:text-xl text-gray-100 max-w-2xl mx-auto">
            Redefining school management with innovation, safety, and care for every student.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-white/10 -skew-y-12 transform origin-top-left"></div>
      </section>

      {/* Our Mission */}
      <section className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <img
            src="/about-mission.jpg" // replace with your actual image path
            alt="Our Mission"
            className="rounded-3xl shadow-2xl w-full object-cover"
          />

          {/* Text */}
          <div className="relative">
            <div className="absolute -top-8 -left-8 w-24 h-24 bg-amber-100 rounded-xl rotate-12"></div>
            <h2 className="text-4xl font-bold text-gray-900">Our Mission</h2>
            <p className="mt-4 text-gray-600 text-lg">
              Our mission is to <strong>revolutionize school management</strong> by making learning smarter, operations seamless, and communication effortless—so every student thrives, and every teacher succeeds.
            </p>
          </div>
        </div>
      </section>

      {/* Unique Highlights Section with Icons */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Makes Us Unique</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We combine experience, technology, and care to create an unmatched school experience.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, idx) => (
              <div key={idx} className="p-8 bg-gray-50 border border-gray-200 rounded-3xl hover:shadow-xl transition">
                <div className="mb-4">{h.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800">{h.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="relative bg-amber-50 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
          <p className="mt-4 text-gray-700 text-lg">
            From a small local school to a leading digital school management system, our journey is all about making school life simpler, smarter, and safer for students and staff alike.
          </p>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="bg-amber-500 text-white py-20 text-center rounded-t-3xl mt-12">
        <h2 className="text-3xl md:text-4xl font-bold">Ready to Transform Your School?</h2>
        <p className="mt-4 text-lg">Join hundreds of schools using SchoolSys to simplify management and boost learning outcomes.</p>
        <button className="mt-8 bg-white text-amber-500 font-semibold px-8 py-3 rounded-full hover:shadow-lg transition">
          Get Started
        </button>
      </section>

    </main>
  );
}
