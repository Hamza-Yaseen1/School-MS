"use client";

import React, { useState } from "react";
import { db } from "@/app/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function AdmissionPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    class: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await addDoc(collection(db, "admissions"), {
        ...formData,
        createdAt: serverTimestamp(),
      });

      alert("Application submitted successfully!");
      setFormData({
        studentName: "",
        parentName: "",
        email: "",
        phone: "",
        class: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to submit admission form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      <section className="bg-amber-500 text-white py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Admission Form</h1>
        <p className="mt-4 text-lg">Apply for admission easily</p>
      </section>

      <section className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 -mt-16">
        <form onSubmit={handleSubmit} className="grid gap-6">
          <input
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Student Name"
            required
            className="input"
          />
          <input
            name="parentName"
            value={formData.parentName}
            onChange={handleChange}
            placeholder="Parent Name"
            required
            className="input"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="input"
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            required
            className="input"
          />

          <select
            name="class"
            value={formData.class}
            onChange={handleChange}
            required
            className="input"
          >
            <option value="">Select Class</option>
            {[...Array(12)].map((_, i) => (
              <option key={i} value={`Class ${i + 1}`}>
                Class {i + 1}
              </option>
            ))}
          </select>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message (optional)"
            rows={4}
            className="input"
          />

          <button
            disabled={loading}
            className="bg-amber-500 text-white py-4 rounded-full font-semibold hover:shadow-lg transition"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </section>
    </main>
  );
}
