"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token && role) {
      if (role === "admin") {
        router.push("/admin");
      } else if (role === "student") {
        router.push("/student");
      }
    }
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Welcome to Student Portal
        </h1>
        <p className="text-gray-600 mb-6">
          A MERN stack application with Authentication, Role-based Access, and
          Dashboards.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="px-6 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 transition"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2 bg-green-500 text-white rounded-xl shadow hover:bg-green-600 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
