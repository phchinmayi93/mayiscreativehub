"use client";

import { useEffect, useState } from "react";

type Student = {
  _id: string;
  name?: string;
  email?: string;
};

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStudents() {
      try {
        const response = await fetch("/api/admin/students");
        if (!response.ok) return;

        const data = await response.json();
        setStudents(data.students || []);
      } catch (error) {
        console.error("Unable to load students:", error);
      } finally {
        setLoading(false);
      }
    }

    loadStudents();
  }, []);

  return (
    <main className="min-h-screen bg-[#080E1C] p-6 text-white md:p-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold">Students Management</h1>
        <p className="mt-2 text-gray-400">
          View and manage registered students.
        </p>

        <div className="mt-8 rounded-xl border border-white/10 bg-[#171B2B] p-6">
          <h2 className="mb-6 text-xl font-semibold">
            Registered Students
          </h2>

          {loading ? (
            <p className="text-gray-400">Loading students...</p>
          ) : students.length === 0 ? (
            <p className="py-8 text-center text-gray-400">
              No student records available yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400">
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student._id} className="border-b border-white/5">
                      <td className="p-4">{student.name || "—"}</td>
                      <td className="p-4">{student.email || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
