"use client";

import React, { useState } from "react";
import { User, BookOpen, ShieldCheck, Settings, XCircle, Info } from "lucide-react";
import { auth, db } from "@/app/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

// Notification component
const Notification = ({
  message,
  type,
  onClose,
}: {
  message: string;
  type: "success" | "error" | "info";
  onClose: () => void;
}) => {
  const bgColor =
    type === "success" ? "bg-green-100 border-green-500 text-green-800" :
    type === "error" ? "bg-red-100 border-red-500 text-red-800" :
    "bg-blue-100 border-blue-500 text-blue-800";

  const Icon =
    type === "success" ? Info :
    type === "error" ? XCircle :
    Info;

  return (
    <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 p-4 border-l-4 rounded shadow ${bgColor} animate-slideIn`}>
      <Icon className="w-6 h-6" />
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-auto font-bold text-lg">&times;</button>
    </div>
  );
};

export default function LoginPage() {
  const router = useRouter();

  const roles = [
    { name: "Teacher", icon: <BookOpen className="w-8 h-8 text-amber-500" /> },
    { name: "Student", icon: <User className="w-8 h-8 text-amber-500" /> },
    { name: "Parent", icon: <ShieldCheck className="w-8 h-8 text-amber-500" /> },
    { name: "Admin", icon: <Settings className="w-8 h-8 text-amber-500" /> },
  ];

  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showNotification = (message: string, type: "success" | "error" | "info") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000); // hide after 5 seconds
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    try {
      setLoading(true);

      // 1️⃣ Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;

      // 2️⃣ Fetch user role from Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        showNotification("User profile not found. Please register first.", "error");
        return;
      }

      const userData = userDoc.data();

      // 3️⃣ Check role
      if (userData.role !== selectedRole) {
        showNotification(`Role mismatch! You are registered as ${userData.role}.`, "error");
        return;
      }

      // 4️⃣ Redirect based on role (dummy links for now)
      showNotification(`Login successful! Welcome ${userData.name}`, "success");
      switch (userData.role) {
        case "Admin":
          router.push("/admin-dashboard"); 
          break;
        case "Teacher":
          router.push("/teacher-dashboard");
          break;
        case "Student":
          router.push("/student-dashboard");
          break;
        case "Parent":
          router.push("/parent-dashboard");
          break;
        default:
          showNotification("Role not recognized!", "info");
      }
    } catch (error: any) {
      console.error("Login Error:", error.message);
      showNotification(`Login failed! ${error.message}`, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gradient-to-br from-amber-100 via-white to-amber-50 min-h-screen flex flex-col items-center relative">
      
      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Hero Banner */}
      <section className="w-full py-28 text-center relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900">Welcome Back!</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            Select your role to login.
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

      {/* Login Form */}
      {selectedRole && (
        <section className="max-w-md w-full bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl px-8 py-12 mt-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center">{selectedRole} Login</h2>
          <p className="mt-2 text-gray-600 text-center">Enter your credentials to continue</p>

          <form onSubmit={handleLogin} className="mt-8 grid gap-6">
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
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 text-white font-semibold py-4 rounded-full hover:shadow-xl transition transform hover:-translate-y-1"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p
            onClick={() => setSelectedRole(null)}
            className="mt-4 text-center text-gray-400 text-sm cursor-pointer hover:underline"
          >
            ← Choose another role
          </p>
        </section>
      )}
    </main>
  );
}
