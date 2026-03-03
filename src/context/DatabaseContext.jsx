// import React, { createContext, useState, useEffect, useContext } from "react";
// import { mockStudents as initialMockData } from "../data/students";

// // Define the context
// const StudentContext = createContext();

// // Helper to determine badge label based on rating
// export const getPerformanceBadge = (rating) => {
//   if (!rating) return null;
//   if (rating >= 4.5)
//     return {
//       label: "Elite Performer",
//       color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
//     };
//   if (rating >= 3.0)
//     return {
//       label: "Strong Performer",
//       color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
//     };
//   return {
//     label: "Developing Talent",
//     color: "bg-amber-500/10 text-amber-400 border-amber-500/20",
//   };
// };

// export function StudentProvider({ children }) {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 1. Initialize Data on Load
//   useEffect(() => {
//     const localData = localStorage.getItem("talentSyncStudents");
//     if (localData) {
//       // If data exists in local storage, use it
//       setStudents(JSON.parse(localData));
//     } else {
//       // Otherwise, initialize with mock data and add rating fields
//       const initializedData = initialMockData.map((s) => ({
//         ...s,
//         rating: 0, // Initialize rating
//         ratingComment: "", // Initialize comment
//       }));
//       setStudents(initializedData);
//       localStorage.setItem(
//         "talentSyncStudents",
//         JSON.stringify(initializedData),
//       );
//     }
//     setLoading(false);
//   }, []);

//   // 2. Action to Update Rating
//   const updateStudentRating = (id, newRating, newComment) => {
//     const updatedStudents = students.map((student) =>
//       student.id === id
//         ? { ...student, rating: newRating, ratingComment: newComment }
//         : student,
//     );

//     // Update state and persist to local storage immediately
//     setStudents(updatedStudents);
//     localStorage.setItem("talentSyncStudents", JSON.stringify(updatedStudents));
//   };

//   // 3. Helper to get a single student
//   const getStudentById = (id) => students.find((s) => s.id === id);

//   if (loading)
//     return <div className="p-10 text-slate-400">Loading TalentOS...</div>;

//   return (
//     <StudentContext.Provider
//       value={{ students, updateStudentRating, getStudentById }}
//     >
//       {children}
//     </StudentContext.Provider>
//   );
// }

// // Custom hook for easy access
// export const useStudents = () => useContext(StudentContext);

// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { initialDatabase } from '../data/seedData';

// const DatabaseContext = createContext();

// export const useDatabase = () => useContext(DatabaseContext);

// export const DatabaseProvider = ({ children }) => {
//   const [db, setDb] = useState(() => {
//     const saved = localStorage.getItem('talentos_db');
//     if (saved) return JSON.parse(saved);
//     return initialDatabase;
//   });

//   useEffect(() => {
//     localStorage.setItem('talentos_db', JSON.stringify(db));
//   }, [db]);

//   const generateSkillsForCourse = (course) => {
//     const maps = {
//       fullstack: ["React", "Node.js", "MongoDB", "Express", "Docker"],
//       frontend: ["React", "Vue", "CSS3", "HTML5", "Figma"],
//       backend: ["Python", "Django", "PostgreSQL", "Docker", "AWS"],
//       uiux: ["Figma", "User Research", "Prototyping", "CSS"]
//     };
//     return maps[course] || ["JavaScript"];
//   };

//   const registerStudent = (data) => {
//     const courseKey = data.course;
//     const generatedExperience = Math.floor(Math.random() * 4) + 1;
//     const generatedRepos = Math.floor(Math.random() * 50) + 10;
//     const generatedProjects = Math.floor(Math.random() * 5) + 3;

//     const newStudent = {
//       id: `stu-${courseKey}-${crypto.randomUUID().slice(0,6)}`,
//       name: data.name,
//       // 🌟 NEW: Instantly generate a default avatar based on their name!
//       avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=random&color=fff&size=256`,
//       course: courseKey,
//       academyId: `${courseKey.substring(0, 2).toUpperCase()}-2026-${Math.floor(Math.random() * 900) + 100}`,
//       githubUsername: data.githubUsername,
//       yearsOfExperience: generatedExperience,
//       repoCount: generatedRepos,
//       skills: generateSkillsForCourse(courseKey),
//       projects: Array(generatedProjects).fill({ name: "Capstone Project", url: "#" }),
//       bio: `Passionate ${courseKey} engineer. Recently evaluated by TalentOS AI. Ready to contribute to high-impact projects.`,
//       socialHandles: { github: `https://github.com/${data.githubUsername}`, linkedin: '', twitter: '' },
//       examScore: null,
//       assignmentScore: null,
//       behaviorScore: null,
//       finalPerformanceScore: null,
//       isNew: true
//     };

//     setDb(prev => {
//       const newState = { ...prev };
//       if (!newState.courses[courseKey]) {
//          newState.courses[courseKey] = { name: courseKey, students: [] };
//       }
//       newState.courses[courseKey].students.push(newStudent);
//       return newState;
//     });

//     return newStudent;
//   };

//   const updateStudentProfile = (courseKey, id, updates) => {
//     setDb(prev => {
//       const newState = { ...prev };
//       const studentIndex = newState.courses[courseKey].students.findIndex(s => s.id === id);
//       if (studentIndex !== -1) {
//         newState.courses[courseKey].students[studentIndex] = { ...newState.courses[courseKey].students[studentIndex], ...updates };
//       }
//       return newState;
//     });
//   };

//   const updateScores = (courseKey, id, scores) => {
//     const total = (Number(scores.examScore) * 0.4) + (Number(scores.assignmentScore) * 0.3) + (Number(scores.behaviorScore) * 0.3);
//     setDb(prev => {
//       const newState = { ...prev };
//       const studentIndex = newState.courses[courseKey].students.findIndex(s => s.id === id);
//       if (studentIndex !== -1) {
//         newState.courses[courseKey].students[studentIndex] = { ...newState.courses[courseKey].students[studentIndex], ...scores, finalPerformanceScore: Number(total.toFixed(1)) };
//       }
//       return newState;
//     });
//   };

//   const clearNewStatus = (courseKey, studentId) => {
//     setDb(prev => {
//       const newState = { ...prev };
//       const studentIndex = newState.courses[courseKey].students.findIndex(s => s.id === studentId);
//       if (studentIndex !== -1 && newState.courses[courseKey].students[studentIndex].isNew) {
//         newState.courses[courseKey].students[studentIndex].isNew = false;
//       }
//       return newState;
//     });
//   };

//   const loginStudent = (academyId, githubUsername) => {
//     let foundStudent = null;
//     let foundCourseKey = null;
//     Object.entries(db.courses).forEach(([key, course]) => {
//       const student = course.students.find(s => s.academyId === academyId && s.githubUsername.toLowerCase() === githubUsername.toLowerCase());
//       if (student) { foundStudent = student; foundCourseKey = key; }
//     });
//     return { student: foundStudent, courseKey: foundCourseKey };
//   };

//   return (
//     <DatabaseContext.Provider value={{ db, registerStudent, updateStudentProfile, updateScores, clearNewStatus, loginStudent }}>
//       {children}
//     </DatabaseContext.Provider>
//   );
// };
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from "react";
import { initialDatabase } from "../data/seedData";

const DatabaseContext = createContext();

export const useDatabase = () => useContext(DatabaseContext);

export const DatabaseProvider = ({ children }) => {
  const [db, setDb] = useState(() => {
    const saved = localStorage.getItem("talentos_db");
    if (saved) return JSON.parse(saved);
    return initialDatabase;
  });

  useEffect(() => {
    localStorage.setItem("talentos_db", JSON.stringify(db));
  }, [db]);

  const generateSkillsForCourse = (course) => {
    const normalizedCourse = course.toLowerCase();
    const maps = {
      fullstack: ["React", "Node.js", "MongoDB", "Express", "Docker"],
      frontend: ["React", "Vue", "CSS3", "HTML5", "Figma"],
      backend: ["Python", "Django", "PostgreSQL", "Docker", "AWS"],
      uiux: ["Figma", "User Research", "Prototyping", "CSS"],
      // 🌟 ADDED DATA ANALYTICS SKILLS
      "data analytics": ["Python", "SQL", "Tableau", "Pandas", "Excel"],
      "data-analytics": ["Python", "SQL", "Tableau", "Pandas", "Excel"],
    };
    return (
      maps[normalizedCourse] || ["Problem Solving", "Communication", "Teamwork"]
    );
  };

  const registerStudent = (data) => {
    const courseKey = data.course;
    const upperAcademyId = data.academyId.toUpperCase();

    // 🌟 1. STRICT PATTERN CHECK (e.g., ACAD-1234)
    const idPattern = /^[A-Z]{3,4}-\d{3,4}$/;
    if (!idPattern.test(upperAcademyId)) {
      return {
        success: false,
        error: "Invalid format. Expected format: ACAD-1234",
      };
    }

    // 🌟 2. EXCLUSIVE WHITELIST CHECK
    // You can add 'validAcademyIds' to your seedData.js later. Using fallbacks for now so you can test.
    const approvedIds = db.validAcademyIds || [
      "ACAD-1234",
      "DATA-5678",
      "UXUI-9012",
      "DEV-0001",
      "TEST-1234",
    ];

    if (!approvedIds.includes(upperAcademyId)) {
      return {
        success: false,
        error: "Access Denied: This Academy ID is not in our official records.",
      };
    }

    // 🌟 3. DUPLICATE CHECK
    const courseData = db.courses[courseKey] || {
      name: courseKey,
      students: [],
    };
    const isDuplicate = courseData.students.some(
      (s) =>
        s.academyId === upperAcademyId ||
        s.githubUsername.toLowerCase() === data.githubUsername.toLowerCase(),
    );

    if (isDuplicate) {
      return {
        success: false,
        error:
          "An account with this Academy ID or GitHub Username already exists.",
      };
    }

    // 🌟 4. AI SIMULATION & DATA GENERATION
    const generatedRepos = Math.floor(Math.random() * 50) + 10;
    const generatedProjects = Math.floor(Math.random() * 5) + 3;
    const simulatedExperience = Math.max(1, Math.floor(generatedRepos / 10));

    const aiGeneratedBio = `AI Analysis: Based on repository data and commit history across ${generatedRepos} repositories, @${data.githubUsername} is identified as a high-potential ${courseKey} engineer with demonstrated expertise in modern development workflows and a strong trajectory for impact.`;

    const newStudent = {
      id: `stu-${courseKey}-${crypto.randomUUID().slice(0, 6)}`,
      name: data.name,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=random&color=fff&size=256`,
      course: courseKey,
      academyId: upperAcademyId,
      githubUsername: data.githubUsername,
      email: data.email,
      yearsOfExperience: simulatedExperience,
      phone: data.phone,
      socialHandles: data.socialHandles,
      bio: aiGeneratedBio,
      repoCount: generatedRepos,
      skills: generateSkillsForCourse(courseKey),
      projects: Array(generatedProjects).fill({
        name: "Capstone Project",
        url: "#",
      }),
      examScore: null,
      assignmentScore: null,
      behaviorScore: null,
      finalPerformanceScore: null,
      isNew: true,
    };

    // 🌟 5. SAVE TO DATABASE
    setDb((prev) => ({
      ...prev,
      courses: {
        ...prev.courses,
        [courseKey]: {
          ...courseData,
          students: [newStudent, ...courseData.students],
        },
      },
    }));

    return { success: true, student: newStudent };
  };

  const updateStudentProfile = (courseKey, id, updates) => {
    setDb((prev) => {
      const courseData = prev.courses[courseKey];
      if (!courseData) return prev;

      const studentIndex = courseData.students.findIndex((s) => s.id === id);
      if (studentIndex === -1) return prev;

      const updatedStudents = [...courseData.students];
      updatedStudents[studentIndex] = {
        ...updatedStudents[studentIndex],
        ...updates,
      };

      return {
        ...prev,
        courses: {
          ...prev.courses,
          [courseKey]: {
            ...courseData,
            students: updatedStudents,
          },
        },
      };
    });
  };

  const updateScores = (courseKey, id, scores) => {
    const total =
      Number(scores.examScore) * 0.4 +
      Number(scores.assignmentScore) * 0.3 +
      Number(scores.behaviorScore) * 0.3;

    setDb((prev) => {
      const courseData = prev.courses[courseKey];
      if (!courseData) return prev;

      const studentIndex = courseData.students.findIndex((s) => s.id === id);
      if (studentIndex === -1) return prev;

      const updatedStudents = [...courseData.students];
      updatedStudents[studentIndex] = {
        ...updatedStudents[studentIndex],
        ...scores,
        finalPerformanceScore: Number(total.toFixed(1)),
      };

      return {
        ...prev,
        courses: {
          ...prev.courses,
          [courseKey]: {
            ...courseData,
            students: updatedStudents,
          },
        },
      };
    });
  };

  const clearNewStatus = (courseKey, studentId) => {
    setDb((prev) => {
      const courseData = prev.courses[courseKey];
      if (!courseData) return prev;

      const studentIndex = courseData.students.findIndex(
        (s) => s.id === studentId,
      );
      if (studentIndex === -1 || !courseData.students[studentIndex].isNew)
        return prev;

      const updatedStudents = [...courseData.students];
      updatedStudents[studentIndex] = {
        ...updatedStudents[studentIndex],
        isNew: false,
      };

      return {
        ...prev,
        courses: {
          ...prev.courses,
          [courseKey]: {
            ...courseData,
            students: updatedStudents,
          },
        },
      };
    });
  };

  const loginStudent = (academyId, githubUsername) => {
    let foundStudent = null;
    let foundCourseKey = null;
    Object.entries(db.courses).forEach(([key, course]) => {
      const student = course.students.find(
        (s) =>
          s.academyId.toUpperCase() === academyId.toUpperCase() &&
          s.githubUsername.toLowerCase() === githubUsername.toLowerCase(),
      );
      if (student) {
        foundStudent = student;
        foundCourseKey = key;
      }
    });
    return { student: foundStudent, courseKey: foundCourseKey };
  };

  return (
    <DatabaseContext.Provider
      value={{
        db,
        registerStudent,
        updateStudentProfile,
        updateScores,
        clearNewStatus,
        loginStudent,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};



