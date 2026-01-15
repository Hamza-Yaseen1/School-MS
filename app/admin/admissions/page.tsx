"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/app/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";

export default function AdminAdmissionsPage() {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) return router.push("/login");

      const snap = await getDoc(doc(db, "users", user.uid));
      if (!snap.exists() || snap.data().role !== "Admin") {
        alert("Admins only");
        return router.push("/login");
      }

      const admissionsSnap = await getDocs(collection(db, "admissions"));
      setData(admissionsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => unsub();
  }, [router]);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Admission Submissions</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">Student</th>
              <th className="p-3">Parent</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Class</th>
            </tr>
          </thead>
          <tbody>
            {data.map(d => (
              <tr key={d.id} className="border-t">
                <td className="p-3">{d.studentName}</td>
                <td className="p-3">{d.parentName}</td>
                <td className="p-3">{d.email}</td>
                <td className="p-3">{d.phone}</td>
                <td className="p-3">{d.class}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
