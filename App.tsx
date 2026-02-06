
import React, { useState } from 'react';
import ProblemScanner from './components/ProblemScanner';
import TestGenerator from './components/TestGenerator';
import { View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.SCANNER);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">فيزيـماث AI</h1>
              <p className="text-[10px] text-slate-500 font-medium">مساعد مدرس الفيزياء والرياضيات الذكي</p>
            </div>
          </div>

          <nav className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveView(View.SCANNER)}
              className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeView === View.SCANNER ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              حل المسائل
            </button>
            <button 
              onClick={() => setActiveView(View.GENERATOR)}
              className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeView === View.GENERATOR ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              صانع الاختبارات
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        {activeView === View.SCANNER ? <ProblemScanner /> : <TestGenerator />}
      </main>

      {/* Quick Navigation - Mobile Only */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-2 flex justify-around">
        <button 
          onClick={() => setActiveView(View.SCANNER)}
          className={`flex flex-col items-center gap-1 ${activeView === View.SCANNER ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          </svg>
          <span className="text-[10px] font-bold">ماسح المسائل</span>
        </button>
        <button 
          onClick={() => setActiveView(View.GENERATOR)}
          className={`flex flex-col items-center gap-1 ${activeView === View.GENERATOR ? 'text-emerald-600' : 'text-slate-400'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span className="text-[10px] font-bold">توليد اختبار</span>
        </button>
      </div>
    </div>
  );
};

export default App;
