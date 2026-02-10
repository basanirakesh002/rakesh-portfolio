import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
      <div className="max-w-5xl w-full bg-white shadow-2xl grid grid-cols-1 md:grid-cols-3">

        {/* LEFT SIDEBAR */}
        <aside className="bg-blue-800 text-white p-6">
          <div className="text-center">
            {/* Profile Photo Placeholder */}
            <div className="w-28 h-28 mx-auto rounded-full bg-white text-blue-800 flex items-center justify-center text-4xl font-bold">
              R
            </div>

            <h1 className="text-2xl font-bold mt-4">Basani Rakesh</h1>
            <p className="text-sm text-blue-200">
              AI & ML | Java Full Stack
            </p>

            {/* Resume Button */}
            <a
              href="/Rakesh_Resume.pdf"
              download
              className="inline-block mt-4 bg-white text-blue-800 px-4 py-2 rounded font-semibold text-sm"
            >
              Download Resume
            </a>
          </div>

          {/* Contact */}
          <div className="mt-8">
            <h2 className="font-semibold text-lg mb-2">Contact</h2>
            <p className="text-sm">📍 Hyderabad, India</p>
            <p className="text-sm">📞 +91 81064 04371</p>
            <p className="text-sm break-all">
              📧 basanirakesh002@gmail.com
            </p>
          </div>

          {/* Links */}
          <div className="mt-6 space-y-2 text-sm">
            <a
              href="https://github.com/basanirakesh002"
              target="_blank"
              rel="noreferrer"
              className="block underline"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rakesh-rakesh-1931a7331/"
              target="_blank"
              rel="noreferrer"
              className="block underline"
            >
              LinkedIn
            </a>
          </div>

          {/* Skills */}
          <div className="mt-8">
            <h2 className="font-semibold text-lg mb-2">Skills</h2>
            <ul className="text-sm space-y-1 text-blue-100">
              <li>Java</li>
              <li>Python</li>
              <li>React.js</li>
              <li>Node.js</li>
              <li>MongoDB</li>
              <li>MySQL</li>
              <li>Machine Learning</li>
              <li>Deep Learning</li>
            </ul>
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="col-span-2 p-8">
          {/* Summary */}
          <section>
            <h2 className="text-2xl font-bold text-blue-800 mb-3">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Detail-driven Computer Science graduate specializing in Artificial
              Intelligence and Machine Learning with strong Java Full Stack
              fundamentals. Passionate about building scalable applications and
              real-world ML solutions.
            </p>
          </section>

          {/* Projects */}
          <section className="mt-8">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">
              Projects
            </h2>

            <Project
              title="OpenCV Object Detection System"
              desc="Real-time object detection using OpenCV, YOLO, and SSD models with live video streams."
              github="#"
              demo="#"
            />

            <Project
              title="Full Stack E-Commerce Platform"
              desc="React, Node.js, Express, MongoDB based e-commerce platform with product comparison features."
              github="#"
              demo="#"
            />

            <Project
              title="Netmo"
              desc="E-commerce website allowing sellers to upload products and users to compare similar items."
              github="#"
              demo="#"
            />
          </section>

          {/* Education */}
          <section className="mt-8">
  <h2 className="text-2xl font-bold text-blue-800 mb-4">
    Education
  </h2>

  {/* B.Tech */}
  <div className="mb-4">
    <p className="font-semibold">
      B.Tech – Computer Science & Engineering (AI & ML)
    </p>
    <p className="text-sm text-gray-600">
      Geetanjali College of Engineering and Technology (2021 – 2025)
    </p>
    <p className="text-sm text-gray-600">
      CGPA: 7.31
    </p>
  </div>

  {/* 12th */}
  <div className="mb-4">
    <p className="font-semibold">
      Intermediate (12th) – MPC
    </p>
    <p className="text-sm text-gray-600">
      Gouthami Junior College (2019 – 2021)
    </p>
    <p className="text-sm text-gray-600">
      Percentage: 96.4%
    </p>
  </div>

  {/* 10th */}
  <div>
    <p className="font-semibold">
      SSC (10th)
    </p>
    <p className="text-sm text-gray-600">
      Krishnaveni Talent School (2019)
    </p>
    <p className="text-sm text-gray-600">
      CGPA: 9.7
    </p>
  </div>
</section>

          {/* Certifications */}
          <section className="mt-8">
            <h2 className="text-2xl font-bold text-blue-800 mb-3">
              Certifications
            </h2>
            <ul className="list-disc list-inside text-gray-700 text-sm">
              <li>Full Stack Web Development – 100xDevs</li>
              <li>Artificial Intelligence – Oracle</li>
              <li>Cryptography & Network Security – Cisco</li>
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
function Project({ title, desc }) {
  return (
    <div className="mb-4 bg-gray-100 p-4 rounded">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}
