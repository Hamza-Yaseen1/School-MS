"use client";

import React, { useState } from "react";
import { User, BookOpen, ShieldCheck, Settings } from "lucide-react";
import { auth, db } from "@/app/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function SignupPage() {
  const roles = [
    { name: "Teacher", icon: <BookOpen className="w-8 h-8 text-amber-500" /> },
    { name: "Student", icon: <User className="w-8 h-8 text-amber-500" /> },
    { name: "Parent", icon: <ShieldCheck className="w-8 h-8 text-amber-500" /> },
    { name: "Admin", icon: <Settings className="w-8 h-8 text-amber-500" /> },
  ];

  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    subject: "",
    department: "",
    class: "",
    section: "",
    rollNumber: "",
    childName: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!selectedRole) return;

    try {
      setLoading(true);

      // 1️⃣ Create Firebase Auth user
      console.log("Step 1: Creating Auth User...");
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;
      console.log("Step 1 Success: User created:", user.uid);

      try {
        // 2️⃣ Update display name
        console.log("Step 2: Updating Profile...");
        await updateProfile(user, { displayName: formData.name });

        // 3️⃣ Save role-specific data to Firestore
        console.log("Step 3: Saving to Firestore...");
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          name: formData.name,
          email: formData.email,
          role: selectedRole,
          phone: formData.phone || null,
          createdAt: serverTimestamp(),
          // Role-specific fields
          subject: selectedRole === "Teacher" ? formData.subject : null,
          department: selectedRole === "Teacher" || selectedRole === "Admin" ? formData.department : null,
          class: selectedRole === "Student" || selectedRole === "Parent" ? formData.class : null,
          section: selectedRole === "Student" ? formData.section : null,
          rollNumber: selectedRole === "Student" ? formData.rollNumber : null,
          childName: selectedRole === "Parent" ? formData.childName : null,
        });
        console.log("Step 3 Success: Firestore document created");

        alert(`Signup successful as ${selectedRole}!`);
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          phone: "",
          subject: "",
          department: "",
          class: "",
          section: "",
          rollNumber: "",
          childName: "",
        });
        setSelectedRole(null);
      } catch (firestoreError: any) {
        console.error("Firestore Error:", firestoreError);
        // CRITICAL: Rollback - Delete the auth user so they can try again
        console.log("Rolling back: Deleting created auth user...");
        await user.delete();
        throw new Error("Failed to save user data. The account was not created. Please try again. Details: " + firestoreError.message);
      }
    } catch (error: any) {
      console.error("Signup Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gradient-to-br from-amber-100 via-white to-amber-50 min-h-screen flex flex-col items-center">
      {/* Hero Banner */}
      <section className="w-full py-28 text-center relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900">Create Account</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            Select your role and fill the form to join our school system.
          </p>
        </div>
      </section>

      {/* Role Selection */}
      {!selectedRole && (
        <section className="max-w-5xl mx-auto px-6 py-16 grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-center">
          {roles.map((role) => (
            <div
              key={role.name}
              onClick={() => setSelectedRole(role.name)}
              className="cursor-pointer p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 border border-gray-200 flex flex-col items-center justify-center gap-4"
            >
              <div className="bg-amber-50 p-4 rounded-full">{role.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800">{role.name}</h3>
            </div>
          ))}
        </section>
      )}

      {/* Signup Form */}
      {selectedRole && (
        <section className="max-w-md w-full bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl px-8 py-12 mt-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center">{selectedRole} Signup</h2>
          <p className="mt-2 text-gray-600 text-center">Create your account to get started</p>

          <form onSubmit={handleSignup} className="mt-8 grid gap-6">
            {/* Common Fields */}
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none bg-white/80 backdrop-blur-sm transition"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none bg-white/80 backdrop-blur-sm transition"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none bg-white/80 backdrop-blur-sm transition"
            />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              required
              className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-amber-500 outline-none bg-white/80 backdrop-blur-sm transition"
            />

            {/* Role-Specific Fields */}
            {selectedRole === "Teacher" && (
              <>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" required className="..." />
                <input type="text" name="department" value={formData.department} onChange={handleChange} placeholder="Department" className="..." />
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" required className="..." />
              </>
            )}
            {selectedRole === "Student" && (
              <>
                <input type="text" name="class" value={formData.class} onChange={handleChange} placeholder="Class" required className="..." />
                <input type="text" name="section" value={formData.section} onChange={handleChange} placeholder="Section" className="..." />
                <input type="text" name="rollNumber" value={formData.rollNumber} onChange={handleChange} placeholder="Roll Number" className="..." />
              </>
            )}
            {selectedRole === "Parent" && (
              <>
                <input type="text" name="childName" value={formData.childName} onChange={handleChange} placeholder="Child's Name" required className="..." />
                <input type="text" name="class" value={formData.class} onChange={handleChange} placeholder="Child's Class" required className="..." />
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" required className="..." />
              </>
            )}
            {selectedRole === "Admin" && (
              <input type="text" name="department" value={formData.department} onChange={handleChange} placeholder="Department / Role" required className="..." />
            )}

            <button type="submit" disabled={loading} className="w-full bg-amber-500 text-white font-semibold py-4 rounded-full hover:shadow-xl transition transform hover:-translate-y-1">
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-700 text-sm">
            Already have an account?{" "}
            <span onClick={() => alert("Redirect to Login Page")} className="text-amber-500 font-semibold cursor-pointer hover:underline">
              Login
            </span>
          </p>

          <p onClick={() => setSelectedRole(null)} className="mt-4 text-center text-gray-400 text-sm cursor-pointer hover:underline">
            ← Choose another role
          </p>
        </section>
      )}
    </main>
  );
}
