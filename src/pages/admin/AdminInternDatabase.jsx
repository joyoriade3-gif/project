
import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useDatabase } from "../../context/DatabaseContext";
import { ArrowLeft, Search, Database, Briefcase, BookOpen, X } from "lucide-react";

import Card from "../../components/shared/Card";
import SkillBadge from "../../components/shared/SkillBadge";
import PerformanceBadge from "../../components/shared/PerformanceBadge";
import EmptyState from "../../components/shared/EmptyState";

export default function AdminInternDatabase() {
  const navigate = useNavigate();
  const location = useLocation();
  const { db } = useDatabase();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCourseFilter, setActiveCourseFilter] = useState(location.state?.courseFilter || null);

  // 1. GET ACTIVE COMPANY
  const activeCompanyId = localStorage.getItem("activeAdminCompanyId");
  const company = db.companies?.[activeCompanyId];

  // Redirect if no session is found
  useEffect(() => {
    if (!company) {
      navigate("/admin");
    }
  }, [company, navigate]);

  // AI Job Match Logic + Strict Performance Sorting (Optimized with useMemo)
  const filteredInterns = useMemo(() => {
    if (!company?.interns) return [];

    return company.interns
      .filter((intern) => {
        // Safe fallbacks to prevent crashes if data is missing
        const skills = intern.skills || [];
        const name = (intern.name || "").toLowerCase();
        const email = (intern.email || "").toLowerCase();
        const bio = (intern.bio || "").toLowerCase();
        const role = (intern.role || "").toLowerCase();
        const course = (intern.course || "").toLowerCase();
        const query = searchQuery.toLowerCase().trim();

        // 🌟 COURSE FILTER OVERRIDE
        if (activeCourseFilter) {
          const internCourse = intern.course || intern.role || "Unassigned";
          if (internCourse !== activeCourseFilter) return false;
          
          // If searching WHILE inside a course filter
          if (query) {
            return (
              name.includes(query) ||
              email.includes(query) ||
              skills.some((skill) => skill.toLowerCase().includes(query))
            );
          }
          return true;
        }

        // --- NORMAL DATABASE SEARCH LOGIC ---
        
        // If the search bar is empty, show everyone (so Admin can see pending interns)
        if (!query) return true;

        // 🚫 EXCLUDE UNGRADED INTERNS from general search results
        if (intern.finalPerformanceScore == null) return false;

        // 1. EXACT MATCH
        const exactMatch =
          name.includes(query) ||
          bio.includes(query) ||
          role.includes(query) ||
          course.includes(query) ||
          skills.some((skill) => skill.toLowerCase().includes(query));

        if (exactMatch) return true;

        // 2. AI NLP SIMULATION
        const stopWords = [
          "the", "student", "intern", "must", "have", "a", "an", "with", "skill",
          "who", "knows", "can", "i", "need", "want", "looking", "for", "in", "and",
        ];
        
        const keywords = query
          .split(/[\s,]+/)
          .filter((word) => !stopWords.includes(word) && word.length > 1);

        if (keywords.length > 0) {
          return keywords.some(
            (keyword) =>
              skills.some((skill) => skill.toLowerCase().includes(keyword)) ||
              bio.includes(keyword)
          );
        }

        return false;
      })
      .sort((a, b) => {
        // STRICT SORT LOGIC: Highest score first, lowest score last
        const scoreA = a.finalPerformanceScore || 0;
        const scoreB = b.finalPerformanceScore || 0;
        return scoreB - scoreA;
      });
  // 👇 FIXED: Changed 'company?.interns' to 'company' to resolve React Compiler error
  }, [company, activeCourseFilter, searchQuery]);

  if (!company) return null;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="text-slate-400 hover:text-white flex items-center gap-2 transition font-medium mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Command Center
          </button>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {activeCourseFilter ? `${activeCourseFilter} Interns` : "Intern Directory"}
          </h1>
          <p className="text-slate-400 mt-1">
            {activeCourseFilter 
              ? `Showing all students enrolled in ${activeCourseFilter}.` 
              : `Search, filter, and manage talent across ${company.companyName}.`}
          </p>
        </div>

        <div className="w-full md:w-auto flex flex-col gap-3">
          {/* 🌟 Clear Course Filter Badge */}
          {activeCourseFilter && (
            <button 
              onClick={() => setActiveCourseFilter(null)}
              className="self-start md:self-end flex items-center gap-2 text-xs font-bold bg-indigo-500/20 text-indigo-400 px-3 py-1.5 rounded-lg hover:bg-rose-500/20 hover:text-rose-400 transition"
            >
              Viewing: {activeCourseFilter} <X className="w-3 h-3" />
            </button>
          )}

          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder={activeCourseFilter ? "Search inside this course..." : "AI Search (Skills, track, bio...)"}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-12 pr-4 py-3 outline-none focus:border-indigo-500 transition shadow-inner"
            />
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredInterns.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInterns.map((intern) => (
            <Link
              to={`/admin/intern/${activeCompanyId}/${intern.id}`}
              key={intern.id}
              className="block h-full outline-none focus:ring-2 focus:ring-indigo-500 rounded-2xl"
            >
              <Card className="p-6 hover:border-indigo-500/50 transition-all h-full flex flex-col cursor-pointer group relative bg-slate-900/80 hover:bg-slate-800/80">
                {/* Notification Pulse for Pending Reviews */}
                {intern.isNew && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-rose-500 rounded-full animate-pulse border-2 border-[#1e293b] shadow-[0_0_10px_rgba(244,63,94,0.5)] z-10"></div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={intern.avatar}
                      alt={intern.name}
                      className="w-14 h-14 rounded-full border-2 border-slate-700 object-cover object-center shadow-md object-top shrink-0 bg-slate-800"
                    />
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition leading-tight">
                        {intern.name}
                      </h3>
                      <div className="flex flex-col gap-0.5">
                        <p className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5 capitalize">
                          <Briefcase className="w-3 h-3" /> {intern.role || "Unassigned"}
                        </p>
                        <p className="text-[11px] font-medium text-indigo-300/80 flex items-center gap-1.5">
                          <BookOpen className="w-3 h-3" /> {intern.course || "General Track"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <PerformanceBadge score={intern.finalPerformanceScore} />
                </div>

                <p className="text-sm text-slate-400 line-clamp-2 mb-6 flex-grow leading-relaxed italic">
                  "{intern.bio || "No bio provided."}"
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-800/50">
                  {(intern.skills || []).slice(0, 3).map((skill) => (
                    <SkillBadge key={skill} skill={skill} />
                  ))}
                  {(intern.skills || []).length > 3 && (
                    <span className="text-xs text-slate-500 font-medium self-center px-2 py-1 bg-slate-800 rounded-md">
                      +{(intern.skills || []).length - 3}
                    </span>
                  )}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Search}
          title={activeCourseFilter ? "Course Empty" : "No Match Found"}
          message={activeCourseFilter ? `No interns match your search in ${activeCourseFilter}.` : `No fully-graded interns match "${searchQuery}".`}
          actionButton={
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCourseFilter(null);
              }}
              className="mt-2 bg-slate-800 hover:bg-slate-700 text-white px-5 py-2.5 rounded-xl font-bold transition"
            >
              Clear All Filters
            </button>
          }
        />
      )}
    </div>
  );
}
