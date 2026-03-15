import React from "react";

const internships = [
  {
    role: "Frontend Developer Intern",
    description: "Work with React and Tailwind CSS to build modern UI.",
    duration: "3 Months",
    mode: "Remote",
  },
  {
    role: "Backend Developer Intern",
    description: "Build APIs and server-side logic using Node.js.",
    duration: "4 Months",
    mode: "Remote",
  },
  {
    role: "Python Developer Intern",
    description: "Develop automation tools and backend services.",
    duration: "3 Months",
    mode: "Hybrid",
  },
  {
    role: "AI & Machine Learning Intern",
    description: "Work on ML models and AI-powered applications.",
    duration: "6 Months",
    mode: "Remote",
  },
];

function Internship() {
  return (
    <section id="internship"className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Internship Opportunities
          </h2>
          <p className="text-gray-500 mt-3">
            Gain real-world experience with FutureCodeHub
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {internships.map((internship, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {internship.role}
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                {internship.description}
              </p>

              <div className="flex justify-between text-xs text-gray-600 mb-4">
                <span className="bg-blue-100 px-2 py-1 rounded">
                  {internship.duration}
                </span>
                <span className="bg-green-100 px-2 py-1 rounded">
                  {internship.mode}
                </span>
              </div>

              <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
                Apply Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Internship;