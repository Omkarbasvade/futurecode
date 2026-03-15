import React from "react";

const courses = [
  {
    title: "Python Programming",
    description: "Learn Python from basics to advanced with real-world projects.",
    level: "Beginner",
  },
  {
    title: "Full Stack Web Development",
    description: "Master HTML, CSS, JavaScript, React, Node.js and databases.",
    level: "Intermediate",
  },
  {
    title: "Data Structures & Algorithms",
    description: "Prepare for coding interviews with advanced DSA concepts.",
    level: "Advanced",
  },
  {
    title: "AI & Machine Learning",
    description: "Build intelligent applications using ML and AI tools.",
    level: "Advanced",
  },
];

const Courses=()=> {
  return (
    <section id="courses"className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Our Courses
          </h2>
          <p className="text-gray-500 mt-3">
            Learn high-demand tech skills with FutureCodeHub
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {course.title}
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                {course.description}
              </p>

              <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                {course.level}
              </span>

              <button className="mt-6 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
                Enroll Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
export default Courses;