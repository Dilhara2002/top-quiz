import React, { useState } from 'react';
import Navbar from './components/Navbar';
import { subjects } from './data/subjects';
import { mlQuestions } from './data/mlData';
import { 
  ChevronLeft, ChevronRight, CheckCircle2, Circle, AlertCircle, 
  RefreshCcw, Trophy, PlayCircle, Zap 
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState('home');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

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
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-700 w-full">
      <Navbar onNavigate={setView} />

      {/* --- HOME VIEW (Full Width) --- */}
      {view === 'home' && (
        <div className="pt-32 min-h-screen flex flex-col items-center justify-center px-6 md:px-20 text-center relative overflow-hidden w-full">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-50/50 via-transparent to-transparent pointer-events-none"></div>
          
          <div className="z-10 w-full space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-[11px] font-black tracking-widest uppercase mx-auto">
              <Zap size={13} fill="currentColor" /> SLIIT REVISION HUB 2026
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.8] text-slate-900 uppercase">
              MASTER YOUR <br /> 
              <span className="text-indigo-600">GRADES.</span>
            </h1>
            <p className="text-slate-500 text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
              Targeted revision path for SLIIT modules. Complete your mid-terms and finals with the highest accuracy across all information technology modules.
            </p>
            <div className="pt-10">
              <button 
                onClick={() => setView('subjects')}
                className="group px-12 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xl transition-all shadow-xl shadow-indigo-100 flex items-center gap-3 mx-auto active:scale-95"
              >
                <PlayCircle size={24} /> EXPLORE SUBJECTS
                <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- SUBJECTS VIEW (Full Width Grid) --- */}
      {view === 'subjects' && (
        <div className="pt-32 w-full px-6 md:px-16 lg:px-24">
          <header className="mb-16 border-l-4 border-indigo-600 pl-6">
            <h2 className="text-5xl font-black tracking-tighter text-slate-900 mb-2 italic uppercase">Select <span className="text-indigo-600">Mission</span></h2>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">SLIIT Academic Year 2026 Modules</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-20">
            {subjects.map((sub) => (
              <div 
                key={sub.id}
                onClick={() => startQuiz(sub)}
                className={`group p-10 rounded-[2.5rem] border transition-all flex flex-col items-start gap-6 relative h-full
                  ${sub.comingSoon 
                    ? 'border-slate-100 bg-slate-50 opacity-60 grayscale cursor-not-allowed' 
                    : 'border-slate-200 bg-white hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/10 cursor-pointer'}`}
              >
                <div className={`p-4 rounded-2xl ${sub.comingSoon ? 'bg-slate-200' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors'}`}>
                  <sub.icon size={32} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-2 leading-none">{sub.name}</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    {sub.comingSoon ? 'Under Development' : '33 Verified Questions'}
                  </p>
                </div>
                {!sub.comingSoon && (
                  <div className="flex items-center gap-1 text-indigo-600 font-black text-xs uppercase tracking-tighter group-hover:gap-3 transition-all">
                    START MODULE <ChevronRight size={16}/>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- QUIZ VIEW (Centred for Readability) --- */}
      {view === 'quiz' && (
        <div className="pt-32 w-full px-6 md:px-20 lg:px-40 pb-32 flex flex-col items-center">
          <div className="w-full max-w-6xl">
            <div className="flex justify-between items-end mb-8 px-2">
              <div className="space-y-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Mission Control</div>
                <div className="text-4xl font-black text-slate-900 italic uppercase">Question {currentIdx + 1}<span className="text-slate-300 not-italic"> / {mlQuestions.length}</span></div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Efficiency</div>
                <div className="text-3xl font-black text-indigo-600">{Math.round((score / (currentIdx || 1)) * 100)}%</div>
              </div>
            </div>

            <div className="h-2 w-full bg-slate-100 rounded-full mb-16 overflow-hidden p-0.5 border border-slate-50">
              <div 
                className="h-full bg-indigo-600 transition-all duration-700 rounded-full shadow-lg shadow-indigo-200"
                style={{ width: `${((currentIdx + 1) / mlQuestions.length) * 100}%` }}
              ></div>
            </div>

            <div className="grid lg:grid-cols-5 gap-12 items-start">
              {/* Question Text */}
              <div className="lg:col-span-3 bg-white border border-slate-200 rounded-[3rem] p-10 md:p-16 shadow-sm">
                <h2 className="text-2xl md:text-4xl font-bold leading-[1.1] text-slate-800 tracking-tight">
                  {mlQuestions[currentIdx].text}
                </h2>
                
                {isAnswered && (
                  <div className="mt-12 p-8 bg-indigo-600 rounded-[2rem] flex gap-5 shadow-xl shadow-indigo-100 animate-in fade-in zoom-in duration-300">
                    <AlertCircle size={28} className="shrink-0 text-white" />
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-indigo-200 mb-1">Expert Review</div>
                      <p className="text-lg font-bold text-white leading-relaxed">{mlQuestions[currentIdx].explanation}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="lg:col-span-2 grid gap-4">
                {mlQuestions[currentIdx].options.map((option, idx) => {
                  let stateStyle = "bg-slate-50 border-slate-100 hover:border-indigo-300 text-slate-600";
                  if (isAnswered) {
                    if (idx === mlQuestions[currentIdx].answer) stateStyle = "bg-emerald-50 border-emerald-500 text-emerald-700 scale-[1.02] shadow-lg shadow-emerald-100";
                    else if (idx === selectedOption) stateStyle = "bg-rose-50 border-rose-500 text-rose-700 opacity-60";
                    else stateStyle = "bg-white border-slate-50 opacity-30 text-slate-300 grayscale";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleOptionSelect(idx)}
                      className={`p-7 rounded-[2rem] border-2 text-left font-black text-xl transition-all flex items-center justify-between group ${stateStyle}`}
                    >
                      <span className="max-w-[85%]">{option}</span>
                      {isAnswered && idx === mlQuestions[currentIdx].answer ? <CheckCircle2 size={28} className="text-emerald-600" /> : <Circle size={22} className="opacity-10 group-hover:opacity-40 transition-opacity" />}
                    </button>
                  );
                })}

                <div className="flex gap-4 mt-8">
                  <button onClick={handlePrev} disabled={currentIdx === 0} className={`flex-1 py-5 rounded-2xl font-black text-sm border-2 border-slate-100 transition-all flex items-center justify-center gap-2 ${currentIdx === 0 ? 'opacity-0' : 'text-slate-400 hover:bg-slate-50'}`}>
                    <ChevronLeft size={20} /> PREVIOUS
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!isAnswered}
                    className={`flex-[2] py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 ${!isAnswered ? 'bg-slate-100 text-slate-400' : 'bg-slate-900 text-white shadow-2xl shadow-slate-200 hover:scale-105 active:scale-95'}`}
                  >
                    {currentIdx === mlQuestions.length - 1 ? 'REVEAL SCORE' : 'NEXT STEP'} <ChevronRight size={22} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- RESULT VIEW --- */}
      {view === 'result' && (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 w-full">
          <div className="max-w-2xl w-full text-center bg-white border border-slate-200 rounded-[4rem] p-16 shadow-2xl relative">
            <div className="w-32 h-32 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-indigo-100 rotate-12">
              <Trophy size={64} className="text-white -rotate-12" />
            </div>
            <h1 className="text-5xl font-black mb-4 text-slate-900 uppercase italic">Training Complete</h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-12 italic">SLIIT Revision Hub Analytics</p>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 text-center">
                <div className="text-6xl font-black text-indigo-600">{score}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3">Verified Correct</div>
              </div>
              <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 text-center">
                <div className="text-6xl font-black text-slate-900">{Math.round((score/mlQuestions.length)*100)}%</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3">Proficiency Grade</div>
              </div>
            </div>

            <button onClick={() => setView('home')} className="w-full py-7 bg-indigo-600 text-white rounded-[2rem] font-black text-2xl flex items-center justify-center gap-4 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
              <RefreshCcw size={28} /> RESTART MISSION
            </button>
          </div>
        </div>
      )}
    </div>
  );
}