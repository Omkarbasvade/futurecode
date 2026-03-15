import React, { useState } from "react";

function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;

    // WhatsApp group link with pre-filled message
    const url = `https://chat.whatsapp.com/Ba8BOl5VmMB0slimU0BURP?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank"); // Opens in a new tab
  };

  return (
    <section id="contact" className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Contact Us</h2>
          <p className="text-gray-500 mt-3">
            Have questions? Get in touch with the FutureCodeHub team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Get in Touch</h3>
            <p className="text-gray-600 mb-4">📧 Email: futurecodehub2005@gmail.com</p>
            <p className="text-gray-600 mb-4">📞 Phone: +91 8530753640</p>
            <p className="text-gray-600 mb-4">📍 Location: Akurdi, Pune, Maharashtra</p>
            <p className="text-gray-500 mt-6">We usually respond within 24 hours.</p>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <form className="space-y-5" onSubmit={handleWhatsApp}>

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-black"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-black"
                required
              />

              <textarea
                placeholder="Your Message"
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-black"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition"
              >
                Send via WhatsApp Group
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ContactSection;