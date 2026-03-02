import React, { useState } from 'react';
import Navbar from './components/Navbar';
import { subjects } from './data/subjects';
import { mlQuestions } from './data/mlData';
import { 
  ChevronLeft, ChevronRight, CheckCircle2, Circle, AlertCircle, 
  RefreshCcw, Trophy, PlayCircle, Zap, Target, 
  ShieldCheck, BarChart3, GraduationCap, BrainCircuit, Star 
} from 'lucide-react';

export default function App() {
  // Navigation & State
  const [view, setView] = useState('home'); // home, subjects, quiz, result
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  // Quiz Control Functions
  const startQuiz = (sub) => {
    if (sub.comingSoon) return;
    setScore(0);
    setCurrentIdx(0);
    setIsAnswered(false);
    setSelectedOption(null);
    setView('quiz');
  };

  const handleOptionSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === mlQuestions[currentIdx].answer) setScore(score + 1);
  };

  const handleNext = () => {
    if (currentIdx < mlQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setView('result');
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-indigo-500/30">
      <Navbar onNavigate={setView} />

      {/* --- HOME VIEW --- */}
      {view === 'home' && (
        <div className="pt-40 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
          {/* Background Glows */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="z-10 max-w-4xl space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-black tracking-widest uppercase animate-pulse">
              <Zap size={14} fill="currentColor" /> SLIIT REVISION HUB 2026
            </div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] text-white">
              MASTER YOUR <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
                GRADES.
              </span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              Targeted revision path for SLIIT modules. Complete your mid-terms and finals with the highest accuracy.
            </p>
            <div className="pt-8">
              <button 
                onClick={() => setView('subjects')}
                className="group px-12 py-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-[2rem] font-black text-xl transition-all shadow-[0_20px_50px_rgba(79,70,229,0.3)] flex items-center gap-3 mx-auto active:scale-95 border-t border-indigo-400"
              >
                <PlayCircle size={28} /> EXPLORE SUBJECTS
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- SUBJECTS VIEW --- */}
      {view === 'subjects' && (
        <div className="pt-32 max-w-7xl mx-auto p-6">
          <header className="mb-16">
            <h2 className="text-5xl font-black tracking-tighter text-white mb-4 italic">SELECT <span className="text-indigo-500 underline decoration-indigo-500/30 underline-offset-8">MISSION</span></h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Available modules for academic year 2026</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjects.map((sub) => (
              <div 
                key={sub.id}
                onClick={() => startQuiz(sub)}
                className={`group p-10 rounded-[3rem] border-2 transition-all flex flex-col items-start gap-6 relative overflow-hidden
                  ${sub.comingSoon 
                    ? 'border-slate-800/50 bg-slate-900/20 opacity-40 grayscale cursor-not-allowed' 
                    : 'border-indigo-500/20 bg-indigo-500/5 hover:border-indigo-500 hover:bg-indigo-500/10 cursor-pointer shadow-2xl shadow-indigo-500/5'}`}
              >
                <div className="p-4 bg-indigo-500/10 rounded-2xl">
                  <sub.icon size={36} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-2">{sub.name}</h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    {sub.comingSoon ? 'Development in Progress' : '33 Questions • Past Paper Based'}
                  </p>
                </div>
                {!sub.comingSoon && (
                  <div className="mt-4 flex items-center gap-2 text-indigo-400 font-black text-xs uppercase tracking-tighter group-hover:gap-4 transition-all">
                    Initialize Training <ChevronRight size={16}/>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- QUIZ VIEW --- */}
      {view === 'quiz' && (
        <div className="pt-32 max-w-4xl mx-auto p-6 pb-32">
          {/* Quiz Progress Header */}
          <div className="flex justify-between items-end mb-12 px-2">
            <div className="space-y-1">
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Mission: Machine Learning</div>
              <div className="text-3xl font-black text-white italic">STEP {currentIdx + 1}<span className="text-slate-700 not-italic"> / {mlQuestions.length}</span></div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Accuracy</div>
              <div className="text-2xl font-black text-indigo-400">{Math.round((score / (currentIdx || 1)) * 100)}%</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 w-full bg-slate-900 rounded-full mb-16 overflow-hidden p-[2px] border border-slate-800">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-700 rounded-full"
              style={{ width: `${((currentIdx + 1) / mlQuestions.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-[3.5rem] p-10 md:p-16 backdrop-blur-3xl shadow-2xl relative">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-12 text-white">
              {mlQuestions[currentIdx].text}
            </h2>

            <div className="grid gap-4">
              {mlQuestions[currentIdx].options.map((option, idx) => {
                let stateStyle = "bg-slate-800/30 border-slate-800 hover:border-indigo-500/50 text-slate-300";
                if (isAnswered) {
                  if (idx === mlQuestions[currentIdx].answer) stateStyle = "bg-green-500/10 border-green-500/50 text-green-400";
                  else if (idx === selectedOption) stateStyle = "bg-red-500/10 border-red-500/50 text-red-400";
                  else stateStyle = "bg-slate-900/20 border-slate-900 opacity-20 text-slate-600";
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionSelect(idx)}
                    className={`p-6 rounded-[1.8rem] border-2 text-left font-bold text-lg transition-all flex items-center justify-between ${stateStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && idx === mlQuestions[currentIdx].answer ? <CheckCircle2 size={24} /> : <Circle size={20} className="opacity-20" />}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="mt-10 p-8 bg-indigo-600 rounded-[2.5rem] flex gap-5 shadow-2xl border-t border-indigo-400 animate-in slide-in-from-bottom-4 duration-500">
                <AlertCircle size={24} className="shrink-0" />
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-indigo-200 mb-1">Expert Insight</div>
                  <p className="text-lg font-bold text-white leading-relaxed">{mlQuestions[currentIdx].explanation}</p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="mt-12 flex justify-between items-center px-4">
            <button onClick={() => setView('home')} className="font-black text-slate-600 hover:text-white transition-colors uppercase tracking-widest text-xs">Abort Training</button>
            <div className="flex gap-4">
              <button onClick={handlePrev} disabled={currentIdx === 0} className={`px-6 py-4 rounded-xl font-black text-xs tracking-widest flex items-center gap-2 ${currentIdx === 0 ? 'opacity-0' : 'text-slate-400 hover:text-white'}`}>
                <ChevronLeft size={18} /> BACK
              </button>
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className={`px-12 py-5 rounded-2xl font-black transition-all flex items-center gap-3 ${!isAnswered ? 'bg-slate-800 text-slate-600' : 'bg-white text-slate-900 hover:scale-105 shadow-xl shadow-white/5'}`}
              >
                {currentIdx === mlQuestions.length - 1 ? 'REVEAL SCORE' : 'NEXT STEP'}
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- RESULT VIEW --- */}
      {view === 'result' && (
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-600/5 blur-[150px]"></div>
          <div className="max-w-xl w-full text-center bg-slate-900/50 border border-slate-800 rounded-[4rem] p-16 backdrop-blur-2xl shadow-2xl relative">
            <div className="w-32 h-32 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 rotate-12 shadow-2xl shadow-indigo-500/40">
              <Trophy size={64} className="-rotate-12 text-white" />
            </div>
            <h1 className="text-5xl font-black mb-4 italic tracking-tighter">MISSION COMPLETE</h1>
            <p className="text-slate-500 font-black tracking-widest text-xs uppercase mb-12">Performance Analytics</p>
            
            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="bg-slate-800/50 p-8 rounded-[2rem] border border-slate-700">
                <div className="text-5xl font-black text-indigo-400">{score}</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Correct</div>
              </div>
              <div className="bg-slate-800/50 p-8 rounded-[2rem] border border-slate-700">
                <div className="text-5xl font-black text-blue-400">{Math.round((score/mlQuestions.length)*100)}%</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-2">Grade</div>
              </div>
            </div>

            <button onClick={() => setView('home')} className="w-full py-6 bg-white text-slate-900 rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:bg-slate-200 transition-all active:scale-95 shadow-2xl shadow-white/5">
              <RefreshCcw size={24} /> RESTART MISSION
            </button>
          </div>
        </div>
      )}
    </div>
  );
}