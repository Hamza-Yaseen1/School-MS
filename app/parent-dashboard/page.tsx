"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/app/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function ParentDashboard() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) return router.push("/login");

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) return router.push("/login");

      const data = docSnap.data();
      if (data.role !== "Parent") {
        alert("Access Denied! Only Parents can access this page.");
        return router.push("/login");
      }

      setUserData(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (loading) return <p className="p-8">Loading...</p>;

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Parent Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </header>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Welcome, {userData.name}</h2>
        <p className="text-gray-700">You are logged in as a Parent.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Parent Features (Placeholder)</h2>
        <ul className="list-disc pl-5 text-gray-700 space-y-2">
          <li>View your child’s classes</li>
          <li>Check assignments and grades</li>
          <li>Contact teachers</li>
        </ul>
      </section>
    </main>
  );
}
