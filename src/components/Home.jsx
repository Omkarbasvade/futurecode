import React from "react";

function Home() {
  // Pre-filled message for WhatsApp group
  const whatsappMessage = encodeURIComponent(
    "Hi, I want to join FutureCodeHub!"
  );
  const whatsappLink = `https://chat.whatsapp.com/Ba8BOl5VmMB0slimU0BURP?text=${whatsappMessage}`;

  return (
    <div>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Build Your Future With  
            <span className="block text-yellow-300">FutureCodeHub</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            Learn programming through real-world projects, internships,
            and industry-ready training designed for future developers.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <a
              href="#courses"
              className="bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Explore Courses
            </a>

            <a
              href="#projects"
              className="border border-white px-7 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition"
            >
              View Projects
            </a>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose FutureCodeHub
            </h2>
            <p className="text-gray-500 mt-3">
              A smarter way to learn programming and build your career
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition text-center">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-xl font-semibold mb-3">Real Projects</h3>
              <p className="text-gray-600">
                Build real software projects that help you gain practical
                coding experience.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition text-center">
              <div className="text-4xl mb-4">🧑‍💻</div>
              <h3 className="text-xl font-semibold mb-3">Expert Mentorship</h3>
              <p className="text-gray-600">
                Learn directly from experienced developers and improve your
                programming skills.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-3">Career Focused</h3>
              <p className="text-gray-600">
                Prepare for internships and tech jobs with industry-level
                training programs.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-black text-white py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">

          <h2 className="text-3xl md:text-4xl font-bold">
            Start Your Coding Journey Today
          </h2>

          <p className="mt-4 text-gray-300">
            Join thousands of learners building their tech careers with
            FutureCodeHub.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block bg-green-500 px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
          >
            Join FutureCodeHub
          </a>

        </div>
      </section>

    </div>
  );
}

export default Home;