import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStudents } from '../context/StudentContext'; // Import context hook
import Card from '../components/Card';
import StarRating from '../components/StarRating'; // Import StarRating
import { ArrowLeft, User, Code2, Briefcase, FolderGit2, CheckCircle2, Save, MessageSquare } from 'lucide-react';

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  // Get getData and update function from context
  const { getStudentById, updateStudentRating } = useStudents(); 
  const student = getStudentById(id);

  // Local state for the form inputs
  const [currentRating, setCurrentRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  // Sync local state with student data on load
  useEffect(() => {
    if (student) {
      setCurrentRating(student.rating || 0);
      setComment(student.ratingComment || '');
    }
  }, [student]);

  const handleSave = () => {
    // Call context function to update global state and localstorage
    updateStudentRating(id, currentRating, comment);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  if (!student) return <div className="p-10 text-center text-white">Student not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* ... Back button ... */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Header */}
        <Card className="md:col-span-2 flex items-start sm:items-center gap-6 !p-8 border-t-4 border-t-indigo-500">
          {/* ... User Avatar & Name section same as before ... */}
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">{student.name}</h1>
            <p className="text-indigo-400 font-medium text-lg mt-1">{student.stackType} Engineer</p>
          </div>
        </Card>

        {/* --- NEW INTERACTIVE ADMIN RATING CARD --- */}
        <Card className="!p-6 bg-slate-800/80 border-indigo-500/30 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Save className="w-5 h-5 text-indigo-400" /> Admin Performance Review
            </h3>
            
            <div className="mb-6 text-center bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
                 <label className="block text-sm font-medium text-slate-400 mb-2">Academy Rating (1-5)</label>
                 <div className="flex justify-center">
                    {/* Interactive Mode */}
                    <StarRating rating={currentRating} onRatingChange={setCurrentRating} size="w-8 h-8" />
                 </div>
                 <div className="mt-2 text-2xl font-bold text-white">{currentRating > 0 ? currentRating.toFixed(1) : '-'} <span className="text-sm text-slate-500">/ 5.0</span></div>
            </div>

            <div className="mb-4">
                 <label className="block text-sm font-medium text-slate-400 mb-2 flex items-center gap-2"><MessageSquare className="w-4 h-4"/> Performance Notes (Optional)</label>
                 <textarea 
                    rows={3}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 resize-none placeholder:text-slate-600"
                    placeholder="Add internal notes about strengths/weaknesses..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                 />
            </div>

            <button 
                onClick={handleSave}
                disabled={currentRating === 0}
                className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${isSaved ? 'bg-emerald-600 text-white' : currentRating === 0 ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'}`}
            >
                {isSaved ? <CheckCircle2 className="w-5 h-5" /> : <Save className="w-5 h-5" />}
                {isSaved ? 'Evaluation Saved' : 'Save Evaluation'}
            </button>
        </Card>
        {/* ----------------------------------------- */}

        {/* ... Stats Grid and Skills Section remain same as before ... */}
      </div>
    </div>
  );
}