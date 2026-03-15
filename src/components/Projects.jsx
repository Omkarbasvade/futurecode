import React from "react";

const projects = [
  {
    title: "AI Photo Generator",
    description: "Generate AI images using HuggingFace API and Stable Diffusion.",
    tech: "React, Python, HuggingFace",
  },
  {
    title: "Zomato Clone",
    description: "A food ordering UI inspired by Zomato with modern design.",
    tech: "HTML, CSS, JavaScript",
  },
  {
    title: "Event Management System",
    description: "Manage events, catering and venue design efficiently.",
    tech: "HTML, CSS, JS, Bootstrap",
  },
  {
    title: "Student Dashboard",
    description: "A dashboard to manage courses, assignments and progress.",
    tech: "React, Tailwind, Node.js",
  },
];

const Projects=()=> {
  return (
    <section  id="projects"className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Projects</h2>
          <p className="text-gray-500 mt-3">
            Explore some amazing projects built by FutureCodeHub
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {project.title}
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                {project.description}
              </p>

              <span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full">
                {project.tech}
              </span>

              <button className="mt-6 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
                View Project
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
export default Projects