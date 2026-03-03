import { useParams } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import Card from '../components/Card';
import StarRating from '../components/StarRating';
import PerformanceBadge from '../components/PerformanceBadge';
import { User, Code2, Briefcase, FolderGit2, CheckCircle2, BadgeCheck, ExternalLink } from 'lucide-react';

export default function PublicProfile() {
  const { id } = useParams();
  const { getStudentById } = useStudents();
  const student = getStudentById(id);

  if (!student) return <div className="min-h-screen bg-[#0f172a] flex items-center justify-center text-slate-400">Getting Student Data...</div>;

  return (
    <div className="min-h-screen bg-[#0f172a] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Trust Header */}
        <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-indigo-900/30 text-indigo-300 px-4 py-2 rounded-full text-sm font-semibold border border-indigo-500/20 backdrop-blur-md mb-6">
                <BadgeCheck className="w-4 h-4 text-indigo-400" /> Verified TalentSync Academy Profile
            </div>
        </div>

        <Card className="!p-0 overflow-hidden border-t-4 border-t-indigo-500 relative">
           {/* Background decoration */}
           <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {/* Header & Avatar */}
            <div className="md:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 flex items-center justify-center shadow-xl">
                <User className="w-12 h-12 text-slate-400" />
              </div>
              <div>
                <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">{student.name}</h1>
                <p className="text-xl text-indigo-400 font-medium flex items-center gap-2">
                    {student.stackType} Engineer
                </p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-400 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800"><Briefcase className="w-4 h-4 text-indigo-400"/> {student.yearsOfExperience} Years Exp</span>
                  <span className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800"><FolderGit2 className="w-4 h-4 text-emerald-400"/> {student.projectsCompleted} Projects</span>
                </div>
              </div>
            </div>

            {/* Rating Showcase Box */}
            <div className="bg-slate-900/80 backdrop-blur-sm rounded-2xl p-6 border border-indigo-500/20 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-purple-600/10 opacity-50"></div>
                 <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 relative z-10">Academy Performance</h2>
                 <div className="relative z-10 mb-2">
                    {/* Read-Only Large Stars */}
                    <StarRating rating={student.rating} readonly size="w-8 h-8" />
                 </div>
                 <div className="relative z-10 mt-2">
                     <PerformanceBadge rating={student.rating} />
                 </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="bg-slate-900/50 p-8 sm:p-10 border-t border-slate-800/50 relative z-10">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-indigo-400"/> Verified Technical Stack
            </h3>
            <div className="flex flex-wrap gap-3">
                {student.skills.map((skill, idx) => (
                <span 
                    key={idx} 
                    className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-800/80 border border-slate-700/80 hover:border-indigo-500/30 rounded-xl text-sm font-semibold text-slate-200 transition-all group cursor-default"
                >
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 group-hover:text-indigo-400 transition-colors" />
                    {skill}
                </span>
                ))}
            </div>
          </div>
           {/* Footer CTA */}
           <div className="bg-[#0f172a] p-4 text-center border-t border-slate-800 flex justify-center">
               <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors">
                   Waitlist to hire talent like {student.name.split(' ')[0]} <ExternalLink className="w-3 h-3" />
               </a>
           </div>
        </Card>
      </div>
    </div>
  );
}