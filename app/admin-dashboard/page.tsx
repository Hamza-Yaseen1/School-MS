"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/app/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

export default function AdminDashboard() {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [allUsers, setAllUsers] = useState<any[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) return router.push("/login");

      const snap = await getDoc(doc(db, "users", user.uid));
      if (!snap.exists() || snap.data().role !== "Admin") {
        alert("Admins only");
        return router.push("/login");
      }

      setUserData(snap.data());

      const usersSnap = await getDocs(collection(db, "users"));
      setAllUsers(usersSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => unsub();
  }, [router]);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={() => signOut(auth).then(() => router.push("/login"))}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </header>

      {userData && (
        <p className="mb-6 text-lg">Welcome, <b>{userData.name}</b></p>
      )}

      <div className="mb-8">
        <button
          onClick={() => router.push("/admin/admissions")}
          className="bg-amber-500 text-white px-6 py-3 rounded-full hover:shadow"
        >
          View Admission Submissions
        </button>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map(u => (
              <tr key={u.id} className="border-t">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
