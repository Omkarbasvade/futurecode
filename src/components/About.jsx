import React from "react";
import omkar from "./omkar.png";
import tribhavan from "./tribhavan.png";
import kapil from "./kapil.png";
import parshant from "./parshant.png";
import person5 from "./vivek.png";

const founders = [
  {
    name: "Omkar Basvade",
    role: "Co-Founder & Developer",
    image: omkar,
    phone: "919766863457",
  },
  {
    name: "Tribhuvan Patil",
    role: "Co-Founder & CEO",
    image: tribhavan,
    phone: "919322044324",
  },
  {
    name: "Kapil Patil",
    role: "Co-Founder & CTO",
    image: kapil,
    phone: "918530753040",
  },
  {
    name: "Parshant Patil",
    role: "Co-Founder & Designer",
    image: parshant,
    phone: "917798206446",
  },
  {
    name: "Vivek Biradar",
    role: "Co-Founder & Team-Leader",
    image: person5,
    phone: "919545809311",
  },
];

function AboutSection() {
  return (
    <section id="about"className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* About Text */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800">
            About FutureCodeHub
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            FutureCodeHub is a modern learning platform focused on teaching
            programming, artificial intelligence, and software development.
            Our mission is to help students gain real-world tech skills and
            build successful careers in the technology industry.
          </p>
        </div>

        {/* Founders */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {founders.map((founder, index) => (
            <div
              key={index}
              className="text-center bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
            >
              <img
                src={founder.image}
                alt={founder.name}
                className="w-40 h-40 mx-auto rounded-full mb-6 object-cover border-4 border-gray-200"
              />

              <h3 className="text-xl font-semibold text-gray-800">
                {founder.name}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                {founder.role}
              </p>

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${founder.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
              >
                Chat on WhatsApp
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default AboutSection;