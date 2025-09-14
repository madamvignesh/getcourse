"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCourses, getAllCourses, postCourse } from "../utils/api";
import Navbar from "../components/Navbar";

interface Course {
    tab_id: string;
    name: string;
    code: string;
}

export default function StudentDashboard() {
    const router = useRouter();
    const [myCourses, setMyCourses] = useState<Course[]>([]);
    const [allCourses, setAllCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const role = localStorage.getItem("role");
        if (role !== "student") {
            router.push("/");
            return;
        }
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const { data: enrolled } = await getCourses();       // student’s enrolled  // all courses
            setMyCourses(enrolled || []);
            const { data } = await getAllCourses();
            setAllCourses(data || []);
        } catch (error) {
            console.error("Failed to fetch courses:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async (course: Course) => {
        console.log("Enrolling in course:", course);
        try {
            await postCourse({ name: course.name, code: course.code });
            fetchData(); // refresh lists
        } catch (error: any) {
            alert(error.response?.data?.error || "Enrollment failed");
        }
    };

    const isEnrolled = (course: Course) =>
        myCourses.some((c) => c.code === course.code);

    return (
        <>
            <Navbar />
            <div className="p-6">
                <h2 className="text-2xl font-bold mb-4">Student Dashboard</h2>

                {loading ? (
                    <p className="text-gray-500">Loading courses...</p>
                ) : (
                    <>
                        {/* My Enrolled Courses */}
                        <h3 className="text-lg font-semibold mb-2">My Courses</h3>
                        {myCourses.length === 0 ? (
                            <p className="text-gray-600 mb-6">No courses enrolled yet.</p>
                        ) : (
                            <ul className="list-disc ml-6 space-y-1 mb-6">
                                {myCourses.map((c) => (
                                    <li key={c.tab_id}>
                                        <span className="font-medium">{c.name}</span> ({c.code})
                                    </li>
                                ))}
                            </ul>
                        )}

                        {/* All Available Courses */}
                        <h3 className="text-lg font-semibold mb-2">Available Courses</h3>
                        <ul className="space-y-2">
                            {allCourses.map((c) => (
                                <li key={c.tab_id} className="flex justify-between items-center border p-2 rounded">
                                    <span>{c.name} ({c.code})</span>
                                    <button
                                        onClick={() => handleEnroll(c)}
                                        disabled={isEnrolled(c)}
                                        className={`px-3 py-1 rounded ${isEnrolled(c)
                                                ? "bg-gray-400 cursor-not-allowed"
                                                : "bg-blue-500 text-white hover:bg-blue-600"
                                            }`}
                                    >
                                        {isEnrolled(c) ? "Enrolled" : "Enroll"}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </>
    );
}
