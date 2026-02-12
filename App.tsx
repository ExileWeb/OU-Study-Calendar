
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import DeadlineItem from './components/DeadlineItem';
import { Deadline } from './types';
import { parseDeadlinesWithAI } from './services/geminiService';
import { generateICS, downloadICSFile } from './services/icsGenerator';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleParse = async () => {
    if (!inputText.trim()) {
      setError("Please paste some text from your module planner first.");
      return;
    }

    setIsParsing(true);
    setError(null);
    try {
      const result = await parseDeadlinesWithAI(inputText);
      const newDeadlines: Deadline[] = result.deadlines.map(d => ({
        ...d,
        id: Math.random().toString(36).substr(2, 9)
      }));
      setDeadlines(prev => [...prev, ...newDeadlines]);
      setInputText('');
    } catch (err: any) {
      setError(err.message || "Something went wrong while reading your text.");
    } finally {
      setIsParsing(false);
    }
  };

  const updateDeadline = useCallback((id: string, updates: Partial<Deadline>) => {
    setDeadlines(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  }, []);

  const deleteDeadline = useCallback((id: string) => {
    setDeadlines(prev => prev.filter(d => d.id !== id));
  }, []);

  const handleExport = () => {
    if (deadlines.length === 0) return;
    const icsContent = generateICS(deadlines);
    downloadICSFile(icsContent);
  };

  return (
    <div className="min-h-screen pb-24">
      <Header />
      
      <main className="container mx-auto px-6 max-w-3xl">
        <section className="mb-14">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Import Assessment Planner</h2>
            <p className="text-slate-500 max-w-md mx-auto">Copy text directly from your OU Study Planner or StudentHome and let Gemini do the hard work.</p>
          </div>

          <div className="bg-white rounded-[2rem] shadow-xl shadow-indigo-100/50 border border-indigo-50/50 p-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 pointer-events-none">
               <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">Input Area</span>
            </div>
            <textarea
              className="w-full h-48 p-8 bg-slate-50/30 rounded-[1.8rem] focus:bg-white focus:ring-4 focus:ring-indigo-50 border-none outline-none transition-all text-sm font-medium text-slate-600 leading-relaxed placeholder-slate-300"
              placeholder="Paste TMA/iCMA/EMA dates here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            
            <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
               <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 px-4">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                  Works with messy planner text
               </div>
               <button
                  onClick={handleParse}
                  disabled={isParsing || !inputText.trim()}
                  className="btn-primary w-full sm:w-auto px-10 py-4 text-white font-bold rounded-2xl shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isParsing ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                      Extract Deadlines
                    </>
                  )}
                </button>
            </div>

            {error && (
              <div className="mx-6 mb-6 p-4 bg-red-50 text-red-600 text-xs font-bold rounded-2xl flex items-center gap-3 border border-red-100 animate-bounce">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                {error}
              </div>
            )}
          </div>
        </section>

        {deadlines.length > 0 && (
          <section className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="flex items-center justify-between mb-8 px-2">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Review Schedule</h2>
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mt-1">{deadlines.length} Assessments Found</p>
              </div>
              <button
                onClick={() => setDeadlines([])}
                className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest px-4 py-2 hover:bg-red-50 rounded-xl"
              >
                Reset All
              </button>
            </div>
            
            <div className="space-y-4 mb-12">
              {deadlines.map((deadline) => (
                <DeadlineItem
                  key={deadline.id}
                  deadline={deadline}
                  onDelete={deleteDeadline}
                  onUpdate={updateDeadline}
                />
              ))}
            </div>

            <div className="sticky bottom-6 glass border border-white/40 p-1 rounded-[2.2rem] shadow-2xl shadow-indigo-200/40">
              <div className="bg-slate-900 rounded-[2rem] p-6 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full -translate-x-16 -translate-y-16 blur-3xl"></div>
                <div className="relative z-10 text-center sm:text-left">
                  <h3 className="font-extrabold text-white text-lg">Generate .ics Calendar</h3>
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mt-1">Ready for Google, Outlook & Apple</p>
                </div>
                <button
                  onClick={handleExport}
                  className="relative z-10 w-full sm:w-auto px-10 py-4 bg-white hover:bg-indigo-50 text-slate-900 font-extrabold rounded-2xl shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-3"
                >
                  <svg className="h-5 w-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Export to Calendar
                </button>
              </div>
            </div>
          </section>
        )}

        {deadlines.length === 0 && !isParsing && (
          <div className="mt-20 flex flex-col items-center justify-center text-center">
            <div className="w-24 h-24 bg-indigo-50 rounded-[2.5rem] flex items-center justify-center mb-6 animate-pulse">
              <svg className="h-10 w-10 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">Your timeline is empty</h3>
            <p className="text-sm text-slate-400 max-w-[280px] font-medium leading-relaxed">
              Paste your module dates above to start organizing your study schedule.
            </p>
          </div>
        )}
      </main>
      
      <footer className="mt-20 py-10 border-t border-slate-100 text-center">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">Crafted for Open University Students</p>
      </footer>
    </div>
  );
};

export default App;
