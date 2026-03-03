import React, { useState, useMemo } from "react";
// ... other imports
import { useStudents } from "../context/StudentContext"; // Import hook
import StarRating from "../components/StarRating"; // Import new components
import PerformanceBadge from "../components/PerformanceBadge";
import Card from "../components/Card";
import { Briefcase, Code } from "lucide-react";

export default function FullstackStudents() {
  // ... router hooks
  const [jdInput, setJdInput] = useState(location.state?.initialJd || "");
  const { students } = useStudents(); // USE CONTEXT DATA INSTEAD OF MOCK

  // UPDATED MATCHING LOGIC ENGINE
  const rankedStudents = useMemo(() => {
    // ... (keep jdLower logic same as before)

    const evaluated = students.map((student) => {
      let score = 0;

      // Rule 1: Skills (+1 each) - same as before
      if (jdInput.trim()) {
        student.skills.forEach((skill) => {
          if (jdLower.includes(skill.toLowerCase())) score += 1;
        });
      }

      // Rule 2: Experience (+0.5) - same as before
      if (student.yearsOfExperience > 2) score += 0.5;

      // Rule 3: Stack Type (+0.5) - same as before
      const stack = student.stackType.toLowerCase();
      if (stack.includes("mern") || stack.includes("fullstack")) score += 0.5;

      // ---- NEW RULE 4: Performance Rating Weight ----
      // Add 50% of their rating to the score (e.g., a 5-star rating adds 2.5 points)
      const ratingWeight = (student.rating || 0) * 0.5;
      score += ratingWeight;

      return { ...student, matchScore: score };
    });

    // Sort descending by the new weighted score
    return evaluated.sort((a, b) => b.matchScore - a.matchScore);
  }, [jdInput, students]); // Add students to dependency array

  return (
  
    

    // ... surrounding layout details
    <div className="space-y-4">

      
      {rankedStudents.map((student, index) => (
        <Card
          key={student.id}
          // ... card props
        >
          <div className="flex items-center gap-5">
            {/* ... (Ranking Badge logic same as before) */}

            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-3">
                {student.name}
                {/* ... (Trophy logic same as before) */}
              </h3>

              {/* --- NEW RATING SECTION IN CARD --- */}
              <div className="flex items-center gap-3 mt-2 mb-3">
                <StarRating rating={student.rating} readonly size="w-4 h-4" />
                <PerformanceBadge rating={student.rating} />
              </div>
              {/* ---------------------------------- */}

              <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4 text-slate-500" />{" "}
                  {student.yearsOfExperience} Yrs Exp
                </span>
                <span className="flex items-center gap-1">
                  <Code className="w-4 h-4 text-slate-500" />{" "}
                  {student.stackType}
                </span>
              </div>
            </div>
          </div>
          

          {/* ... rest of the card (skills list) */}
        </Card>
      ))}
    </div>
    // ...
  );
}
