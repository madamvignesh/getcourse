"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getStudents,
  getAllCourses,
  postNewCourse,
  deleteCourse,
  getStudentsCourses,
  deleteCourseList
} from "../utils/api";
import Navbar from "../components/Navbar";

interface StudentCourse {
  sub_id: string;
  name: string;
  code: string;
}

interface Student {
  id: string;
  username: string;
  courses: StudentCourse[]; // attach courses here
}

interface Course {
  tab_id: string;
  name: string;
  code: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [newCourse, setNewCourse] = useState({ name: "", code: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      router.push("/");
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const [s, c, sc] = await Promise.all([
        getStudents(),
        getAllCourses(),
        getStudentsCourses(),
      ]);

      // merge studentCourses into each student
      const mergedStudents = (s.data || []).map((stu: Student) => ({
        ...stu,
        courses: (sc.data || []).filter(
          (course: any) => course.id === stu.id
        ),
      }));

      setStudents(mergedStudents);
      setCourses(c.data || []);
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setError("Failed to load data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  // Add new course to coursesList
  const handleAddCourse = async () => {
    if (!newCourse.name.trim() || !newCourse.code.trim()) {
      alert("Course name and code are required.");
      return;
    }
    try {
      await postNewCourse(newCourse);
      setNewCourse({ name: "", code: "" });
      fetchData();
    } catch (err) {
      console.error("Failed to add course:", err);
      alert("Failed to add course.");
    }
  };

  const handleDeleteCourseList = async (id: string) =>{
    if (!confirm("Delete this course from courses list?")) return;
    try {
      await deleteCourseList(id);
      fetchData();
    } catch (err) {
      console.error("Failed to delete course:", err);
      alert("Failed to delete course.");
    }
  }
  // Delete a course from course
  const handleDeleteCourse = async (id: string) => {
    if (!confirm("Delete this course from courses list?")) return;
    try {
      await deleteCourse(id);
      fetchData();
    } catch (err) {
      console.error("Failed to delete course:", err);
      alert("Failed to delete course.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <>
            {/* Add Course */}
            <div className="mt-6 flex gap-2 mb-8">
              <input
                value={newCourse.name}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, name: e.target.value })
                }
                placeholder="Course Name"
                className="flex-1 p-2 border rounded"
              />
              <input
                value={newCourse.code}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, code: e.target.value })
                }
                placeholder="Course Code"
                className="flex-1 p-2 border rounded"
              />
              <button
                onClick={handleAddCourse}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Add
              </button>
            </div>

            {/* Courses Section */}
            <div className="mb-10">
              <h3 className="text-xl font-semibold mb-2">All Courses</h3>
              {courses.length === 0 ? (
                <p className="text-gray-600">No courses available.</p>
              ) : (
                <ul className="ml-6 space-y-2">
                  {courses.map((c) => (
                    <li
                      key={c.tab_id}
                      className="flex items-center justify-between w-96"
                    >
                      <span>
                        <span className="font-medium">{c.name}</span> ({c.code})
                      </span>
                      <button
                        onClick={() => handleDeleteCourseList(c.tab_id)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Students Section */}
            <div>
              <h3 className="text-xl font-semibold mb-2">Students</h3>
              {students.length === 0 ? (
                <p className="text-gray-600">No students found.</p>
              ) : (
                <ul className="space-y-3">
                  {students.map((s) => (
                    <li
                      key={s.id}
                      className="border rounded-lg p-3 bg-gray-50 shadow-sm"
                    >
                      <details className="group">
                        <summary className="flex items-center justify-between cursor-pointer">
                          <span className="font-medium">{s.username}</span>
                          <span className="text-sm text-gray-500 group-open:hidden">
                            ▼ Show Courses
                          </span>
                          <span className="text-sm text-gray-500 hidden group-open:inline">
                            ▲ Hide Courses
                          </span>
                        </summary>

                        {/* Enrolled Courses */}
                        <div className="mt-3 pl-4">
                          {s.courses && s.courses.length > 0 ? (
                            <ul className="space-y-1">
                              {s.courses.map((course) => (
                                <li
                                  key={course.sub_id}
                                  className="flex items-center justify-between bg-white p-2 rounded border"
                                >
                                  <span>
                                    {course.name} ({course.code})
                                  </span>
                                  <button
                                    onClick={() =>
                                      handleDeleteCourse(course.sub_id)
                                    }
                                    className="text-red-500 hover:underline text-sm"
                                  >
                                    Remove
                                  </button>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-gray-500 text-sm">No courses enrolled.</p>
                          )}
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              )}
            </div>

          </>
        )}
      </div>
    </>
  );
}
