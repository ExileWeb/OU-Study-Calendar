
import React from 'react';
import { Deadline } from '../types';

interface DeadlineItemProps {
  deadline: Deadline;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Deadline>) => void;
}

const DeadlineItem: React.FC<DeadlineItemProps> = ({ deadline, onDelete, onUpdate }) => {
  return (
    <div className="group bg-white p-5 rounded-2xl border border-indigo-50 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex-shrink-0 px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-indigo-100">
              {deadline.moduleCode || 'OU Core'}
            </span>
            <input
              className="flex-1 text-lg font-bold text-slate-800 bg-transparent border-b-2 border-transparent focus:border-indigo-400 focus:outline-none placeholder-slate-300"
              value={deadline.title}
              onChange={(e) => onUpdate(deadline.id, { title: e.target.value })}
              placeholder="Assessment Title"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 font-medium">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <input
                type="date"
                className="bg-transparent focus:outline-none cursor-pointer hover:text-indigo-600"
                value={deadline.date}
                onChange={(e) => onUpdate(deadline.id, { date: e.target.value })}
              />
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <input
                type="time"
                className="bg-transparent focus:outline-none cursor-pointer hover:text-indigo-600"
                value={deadline.time}
                onChange={(e) => onUpdate(deadline.id, { time: e.target.value })}
              />
            </div>
          </div>
        </div>
        
        <div className="flex md:flex-col items-center gap-2">
          <button
            onClick={() => onDelete(deadline.id)}
            className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
            title="Remove"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
      <div className="mt-4 relative">
        <textarea
          className="w-full text-xs text-slate-500 bg-slate-50/50 p-3 rounded-xl border border-slate-100 focus:border-indigo-200 focus:bg-white focus:outline-none resize-none transition-all"
          rows={1}
          placeholder="Optional notes or description..."
          value={deadline.description}
          onChange={(e) => onUpdate(deadline.id, { description: e.target.value })}
        />
        <div className="absolute right-3 top-3 pointer-events-none opacity-20">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
        </div>
      </div>
    </div>
  );
};

export default DeadlineItem;
