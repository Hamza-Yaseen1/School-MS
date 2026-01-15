"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { auth, db } from "@/app/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [userData, setUserData] = useState<{ name: string; role: string; photoURL?: string } | null>(null);
  const router = useRouter();

  // Listen for auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData({
            name: data.name || "",
            role: data.role || "",
            photoURL: data.photoURL || "",
          });
        }
      } else {
        setUserData(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUserData(null);
    router.push("/login");
  };

  // Role-based dashboard link
  const dashboardLink = () => {
    if (!userData) return "/login";
    switch (userData.role) {
      case "Admin":
        return "/admin-dashboard";
      case "Teacher":
        return "/teacher-dashboard";
      case "Student":
        return "/student-dashboard";
      case "Parent":
        return "/parent-dashboard";
      default:
        return "/";
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 relative z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-[#f59e0b] flex items-center justify-center font-bold text-white">
              <Link href="/">S</Link>
            </div>
            <span className="text-lg font-semibold text-gray-800">
              <Link href="/">SchoolMS</Link>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-gray-600">
            <Link href="/" className="hover:text-gray-900 transition">Home</Link>
            <Link href="/about" className="hover:text-gray-900 transition">About</Link>
            <Link href="/admission" className="relative group text-gray-600">
              Admission
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-[#f59e0b] transition-all group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4 relative">
            {!userData ? (
              <Link
                href="/login"
                className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
              >
                Login
              </Link>
            ) : (
              <div className="relative">
                {/* Profile Button */}
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 rounded-full border border-gray-300 px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                >
                  {/* Profile Pic */}
                  <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    {userData.photoURL ? (
                      <img src={userData.photoURL} alt="Profile" className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-gray-600 font-semibold">{userData.name.charAt(0)}</span>
                    )}
                  </div>
                  <span>{userData.role}: {userData.name}</span>
                </button>

                {/* Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-xl border border-gray-200 py-2 z-50">
                    <Link
                      href={dashboardLink()}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      My Dashboard
                    </Link>
                    <Link
                      href="/settings"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700 text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-6 py-4 space-y-4 text-gray-700">
            <Link href="/" className="block">Home</Link>
            <Link href="/about" className="block">About</Link>
            <Link href="/admission" className="block">Admission</Link>

            {!userData ? (
              <Link
                href="/login"
                className="inline-block mt-2 rounded-full bg-[#f59e0b] px-4 py-2 text-white text-sm font-medium"
              >
                Login
              </Link>
            ) : (
              <div className="flex flex-col gap-2 mt-2 border-t pt-2">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    {userData.photoURL ? (
                      <img src={userData.photoURL} alt="Profile" className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-gray-600 font-semibold">{userData.name.charAt(0)}</span>
                    )}
                  </div>
                  <span className="font-medium">{userData.role}: {userData.name}</span>
                </div>
                <Link href={dashboardLink()} className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  My Dashboard
                </Link>
                <Link href="/settings" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
