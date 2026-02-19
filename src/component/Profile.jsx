import React from "react";

const Profile = () => {
  return (
    <div className="max-w-4xl mx-auto bg-gray-200 p-6 rounded-xl mt-40  shadow-sm">
      
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-6">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold text-lg">
          MA
        </div>

        {/* Name & Role */}
        <div>
          <h2 className="font-semibold  font-['Great_Vibes'] text-2xl italic text-pink-900 drop-shadow-md ">
            <span className="text-rose-700">   Maryam </span>
            <span className="text-gray-600">Abdullateef</span>
             
          </h2>
          <p className="text-gray-500 text-sm">
            Full-Stack Engineering
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {/* Repos */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <p className="text-gray-500 text-sm">Repos</p>
          <h3 className="text-xl font-semibold">22</h3>
        </div>

        {/* Stars */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <p className="text-gray-500 text-sm">Stars</p>
          <h3 className="text-xl font-semibold">156</h3>
        </div>

        {/* Score */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <p className="text-gray-500 text-sm">Score</p>
          <h3 className="text-xl font-semibold">88%</h3>
        </div>
      </div>

      {/* PROFESSIONAL SUMMARY */}
      <div className="flex gap-3">
        <div className="bg-white p-5 rounded-lg shadow-sm mb-6">
        <h3 className="font-semibold text-gray-800 mb-2">
          PROFESSIONAL SUMMARY
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          A driven full-stack developer with a passion for building scalable
          web applications. Proficient in React, Node.js, and MongoDB with
          hands-on open-source contributions.
        </p>
      </div>
      <div className="bg-white p-5 rounded-lg shadow-sm mb-6">
        <h3 className="font-semibold text-gray-800 mb-2">
          SKILL DESCRIPTION
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
         Proficient in Javascript/TypeScript, React, Node.js, Express, MongoDB, PosgreSQL, REST APIs, Git and CI/CD pipelines.Familiar with Docker and Cloud deployment and AWS.
        </p>
      </div>
      </div>
    
      {/* Experience */}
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
          <div className="">
            <h4 className="text-sm font-semibold text-gray-700 mb-1">
              Skills
            </h4>
            <p className="text-sm text-gray-600">
              JavaScript, TypeScript, React, Node.js, MongoDB, Express,
              PostgreSQL, Docker
            </p>
          </div>
          {/* Experiance */}

          <div className="mt-5">
            <h4 className="text-sm font-semibold text-gray-700 mb-1">
              Experience
            </h4 >
            <p className="text-sm text-gray-600">
             Build 3 production-grade appclications including an e-commerce platform, a project management tool, and a real-time chat system. Contribution to 5 open-surce repositories with merged pull requests.
            </p>
          </div>
        </div>

      </div>
    </section>

    

      {/* SKILLS */}
      <div className="bg-white p-5 rounded-lg shadow-sm mt-10">
        <h3 className="font-semibold text-gray-800 mb-3">
          Skills
        </h3>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-3 mb-3">
          {[
            "JavaScript",
            "React",
            "Node.js",
            "MongoDB",
            "Express",
            " PostgreSQL",
            " Docker",
           
            "Tailwind CSS",
          ].map((skill) => (
            <span
              key={skill}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>

        <p className="text-gray-600 text-sm">
Frontend Developer specializing in React and Tailwind CSS. Proficient in creating component-based UI systems and implementing responsive design patterns.
        </p>
      </div>

    </div>
  );
};

export default Profile;
