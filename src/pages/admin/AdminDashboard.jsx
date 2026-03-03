import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDatabase } from "../../context/DatabaseContext";
import {
  Users,
  Clock,
  ChevronRight,
  FolderOpen,
  AlertCircle,
  Search,
  Download,
  XCircle,
  RefreshCw // <-- Added this icon for the reset button
} from "lucide-react";
import Card from "../../components/shared/Card";
import PerformanceBadge from "../../components/shared/PerformanceBadge";

export default function AdminDashboard() {
  const { db } = useDatabase();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showPendingOnly, setShowPendingOnly] = useState(false);
  const listRef = useRef(null); 

  // 🌟 RESET DATABASE FUNCTION
  const handleResetDatabase = () => {
    if (window.confirm("⚠️ Are you sure? This will erase all newly registered students and completely reset the database back to your seedData.js file.")) {
      localStorage.clear(); 
      window.location.reload(); 
    }
  };

  // Calculate Hub Stats across all courses
  let totalStudents = 0;
  let pendingReviews = 0;
  const allStudents = [];

  Object.entries(db.courses).forEach(([courseKey, course]) => {
    totalStudents += course.students.length;
    course.students.forEach((student) => {
      const isPending = student.finalPerformanceScore === null || student.isNew;
      if (isPending) pendingReviews++;
      allStudents.push({
        ...student,
        courseKey,
        courseName: course.name,
        isPending,
      });
    });
  });

  // Filtering Logic
  let displayedStudents = allStudents;

  // 1. Filter by Pending
  if (showPendingOnly) {
    displayedStudents = displayedStudents.filter(
      (student) => student.isPending,
    );
  }

  // 🌟 2. SUPERCHARGED SEARCH FILTER
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    displayedStudents = displayedStudents.filter((student) => {
      // Check Name & ID
      const matchName = student.name?.toLowerCase().includes(query);
      const matchId = student.academyId?.toLowerCase().includes(query);
      
      // Check Course Name (e.g., "Data Analytics")
      const matchCourse = student.courseName?.toLowerCase().includes(query);
      
      // Check Skills Array (e.g., "Python", "React")
      // We use .some() to see if ANY skill in the array matches the search
      const matchSkills = student.skills?.some(skill => 
        skill.toLowerCase().includes(query)
      );

      // If ANY of these are true, show the student!
      return matchName || matchId || matchCourse || matchSkills;
    });
  }

  // 3. Default view
  if (!searchQuery && !showPendingOnly) {
    displayedStudents = displayedStudents.slice(-5).reverse();
  }

  const handlePendingCardClick = () => {
    setShowPendingOnly(!showPendingOnly);
    setTimeout(
      () =>
        listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      100,
    );
  };

  const handleDownloadReport = () => {
    let csvContent =
      "Academy ID,Name,Cohort,Email,Experience (Yrs),Exam Score,Projects,Soft Skills,Final Score\n";

    allStudents.forEach((student) => {
      const row = [
        student.academyId,
        student.name,
        student.courseName,
        student.email || "N/A",
        student.yearsOfExperience || 0,
        student.examScore || "Pending",
        student.assignmentScore || "Pending",
        student.behaviorScore || "Pending",
        student.finalPerformanceScore || "Pending",
      ].join(",");
      csvContent += row + "\n";
    });

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `TalentOS_Hub_Report_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* HEADER & ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Command Center
          </h1>
          <p className="text-slate-400 mt-2">
            Overview of hub performance and active cohorts.
          </p>
        </div>
        
        {/* 🌟 ACTION BUTTONS CONTAINER */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          
          {/* RESET DATABASE BUTTON */}
          <button
            onClick={handleResetDatabase}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 font-bold py-2.5 px-4 rounded-xl transition active:scale-95"
            title="Wipe local storage and reload from seedData.js"
          >
            <RefreshCw className="w-5 h-5" /> Sync Database
          </button>

          {/* EXPORT BUTTON */}
          <button
            onClick={handleDownloadReport}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-6 rounded-xl transition active:scale-95"
          >
            <Download className="w-5 h-5" /> Export Data
          </button>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 border-indigo-500/20 bg-indigo-500/5">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-indigo-500/20 rounded-xl text-indigo-400">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                Total Active Students
              </p>
              <h2 className="text-3xl font-black text-white">
                {totalStudents}
              </h2>
            </div>
          </div>
        </Card>

        <Card
          onClick={handlePendingCardClick}
          className={`p-6 border-rose-500/20 bg-rose-500/5 cursor-pointer hover:bg-rose-500/10 transition-all ${showPendingOnly ? "ring-2 ring-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.2)]" : ""}`}
          title="Click to view pending students"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 bg-rose-500/20 rounded-xl text-rose-400">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                Pending Assessments
                {showPendingOnly && (
                  <span className="text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full normal-case">
                    Filtering
                  </span>
                )}
              </p>
              <h2 className="text-3xl font-black text-white">
                {pendingReviews}
              </h2>
            </div>
          </div>
        </Card>
      </div>

      {/* MANAGE COHORTS */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <FolderOpen className="w-5 h-5 text-indigo-400" /> Manage Cohorts
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(db.courses).map(([courseKey, course]) => (
            <Card
              key={courseKey}
              onClick={() => navigate(`/admin/database/${courseKey}`)}
              className="p-6 cursor-pointer hover:border-indigo-500/50 hover:bg-slate-800/50 transition-all group"
            >
              <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition capitalize">
                {course.name}
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                {course.students.length} Enrolled Students
              </p>
              <div className="mt-4 flex items-center text-sm font-bold text-indigo-500 group-hover:text-indigo-400">
                Open Database <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* RECENT ACTIVITY / SEARCH / PENDING RESULTS */}
      <div ref={listRef} className="scroll-mt-6">
        <Card
          className={`p-6 transition-colors ${showPendingOnly ? "border-rose-500/30" : ""}`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              {showPendingOnly ? (
                <>
                  <AlertCircle className="w-5 h-5 text-rose-500" /> Needs Review
                  ({displayedStudents.length})
                </>
              ) : searchQuery ? (
                <>
                  <Search className="w-5 h-5 text-indigo-400" /> Search Results
                </>
              ) : (
                <>
                  <Clock className="w-5 h-5 text-indigo-400" /> Recent
                  Registrations
                </>
              )}
            </h2>

            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Clear Filter Button */}
              {showPendingOnly && (
                <button
                  onClick={() => setShowPendingOnly(false)}
                  className="flex items-center gap-1.5 text-rose-400 hover:text-rose-300 text-sm font-medium transition whitespace-nowrap"
                >
                  <XCircle className="w-4 h-4" /> Clear Filter
                </button>
              )}

              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name, course, or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-2 outline-none focus:border-indigo-500 transition"
                />
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-800/50">
            {displayedStudents.map((student) => (
              <div
                key={student.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800/20 -mx-4 px-4 rounded-lg transition"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-10 h-10 rounded-full object-cover object-center border-2 border-slate-700"
                    />
                    {student.isNew && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-[#1e293b]"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{student.name}</h3>
                    <div className="flex items-center gap-2 text-xs font-mono mt-0.5">
                      <span className="text-indigo-400 capitalize">
                        {student.courseName}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400">
                        {student.academyId}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <PerformanceBadge score={student.finalPerformanceScore} />
                  <button
                    onClick={() =>
                      navigate(
                        `/admin/student/${student.courseKey}/${student.id}`,
                      )
                    }
                    className={`p-2 rounded-xl text-slate-300 hover:text-white transition ${showPendingOnly ? "bg-rose-500/20 hover:bg-rose-600 text-rose-300" : "bg-slate-800 hover:bg-indigo-600"}`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {displayedStudents.length === 0 && (
              <div className="text-center py-8">
                <p className="text-slate-500 text-sm">
                  {showPendingOnly
                    ? "Great job! All students have been graded."
                    : "No students found matching your criteria."}
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
