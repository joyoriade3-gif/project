 import React from "react";
 const ExperienceCV = () => {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 mt-10">
      {/* Grid wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* EXPERIENCE CARD */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-blue-600 text-sm">📄</span>
            <h3 className="text-sm font-semibold text-gray-700 uppercase">
              Experience
            </h3>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed">
            Built 3 production-grade applications including an e-commerce
            platform, a project management tool, and a real-time chat system.
            Contributed to 5 open-source repositories with merged pull requests.
          </p>
        </div>

        {/* GENERATED CV CARD */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-blue-600 text-sm">🧾</span>
            <h3 className="text-sm font-semibold text-gray-700 uppercase">
              Generated CV
            </h3>
          </div>

          {/* Name */}
          <h2 className="text-lg font-semibold text-gray-800">
            Maryam Abdullateef
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Full-Stack Engineering
          </p>

          {/* Summary */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-1">
              Summary
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Passionate full-stack developer with hands-on experience building
              scalable web applications using React, Node.js, and MongoDB.
              Strong problem-solving skills with a focus on clean architecture
              and user-centric design.
            </p>
          </div>

          {/* Skills */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-1">
              Skills
            </h4>
            <p className="text-sm text-gray-600">
              JavaScript, TypeScript, React, Node.js, MongoDB, Express,
              PostgreSQL, Docker
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExperienceCV;
