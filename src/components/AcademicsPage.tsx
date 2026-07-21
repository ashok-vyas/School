import React, { useState } from 'react';
import { BookOpen, MonitorPlay, Sparkles, Trophy, Cpu, Palette, Compass, GraduationCap, ChevronRight, CheckCircle } from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data';

export default function AcademicsPage() {
  const [selectedProg, setSelectedProg] = useState(ACADEMIC_PROGRAMS[0].id);

  const activeProgram = ACADEMIC_PROGRAMS.find(p => p.id === selectedProg) || ACADEMIC_PROGRAMS[0];

  return (
    <div className="space-y-16 pb-16 font-sans">
      {/* Page Header */}
      <section className="bg-blue-950 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto space-y-4 relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-blue-900 border border-blue-800 text-yellow-300 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            Empowering Minds
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Academic Programs</h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Delivering quantitative, interactive, and value-based education structured beautifully from Nursery to 8th Standard in Ramnagar, Pali.
          </p>
        </div>
      </section>

      {/* Program Selection & Details Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Side: Program List Tabs */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-gray-900 font-extrabold text-lg border-b border-gray-100 pb-3">Educational Levels</h3>
          <div className="space-y-2">
            {ACADEMIC_PROGRAMS.map((prog) => {
              const isSelected = selectedProg === prog.id;
              return (
                <button
                  key={prog.id}
                  onClick={() => setSelectedProg(prog.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex justify-between items-center ${
                    isSelected
                      ? 'bg-blue-50 border-blue-200 shadow-sm ring-1 ring-blue-500/10'
                      : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                  }`}
                >
                  <div>
                    <h4 className={`font-bold text-sm ${isSelected ? 'text-blue-900' : 'text-gray-900'}`}>
                      {prog.name.split(' (')[0]}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 font-mono">{prog.classes}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-blue-700 translate-x-1' : 'text-gray-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Quick Notice Panel */}
          <div className="bg-yellow-50/60 p-6 rounded-2xl border border-yellow-100 space-y-3">
            <p className="text-xs font-mono font-bold text-yellow-800 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Special Integration
            </p>
            <h4 className="font-extrabold text-gray-900 text-sm">Smart Class Visualizations</h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Every class is fitted with electronic projectors and smart tools. No dry lecturing; concepts in maths, English spelling, and environmental sciences are rendered visually.
            </p>
          </div>
        </div>

        {/* Right Side: Detailed Curricular Content */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm space-y-8">
          <div>
            <span className="bg-blue-100 text-blue-800 text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {activeProgram.classes}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mt-3">
              {activeProgram.name}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mt-3">
              {activeProgram.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-100">
            {/* Core Curriculum subjects */}
            <div className="space-y-4">
              <h4 className="font-extrabold text-gray-900 text-base flex items-center gap-2 border-b border-gray-50 pb-2">
                <BookOpen className="w-4 h-4 text-blue-700" />
                Syllabus & Core Subjects
              </h4>
              <ul className="space-y-2.5">
                {activeProgram.curriculum.map((subject, index) => (
                  <li key={index} className="flex gap-2.5 text-xs text-gray-700 leading-relaxed font-semibold">
                    <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{subject}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Special features */}
            <div className="space-y-4">
              <h4 className="font-extrabold text-gray-900 text-base flex items-center gap-2 border-b border-gray-50 pb-2">
                <Sparkles className="w-4 h-4 text-yellow-500" />
                Program Highlights
              </h4>
              <ul className="space-y-2.5">
                {activeProgram.features.map((feature, index) => (
                  <li key={index} className="flex gap-2.5 text-xs text-gray-700 leading-relaxed font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0 mt-1.5"></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Daily Schedule Preview */}
          <div className="bg-blue-900 text-white rounded-2xl p-6 shadow-md space-y-4">
            <h4 className="font-extrabold text-white text-base">Standard Academic Timetable</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-mono text-[11px]">
              <div className="bg-blue-800/60 p-3 rounded-xl border border-blue-700/50">
                <p className="text-yellow-300 font-bold">08:30 AM</p>
                <p className="text-slate-200 mt-1">Morning Assembly & Prayers</p>
              </div>
              <div className="bg-blue-800/60 p-3 rounded-xl border border-blue-700/50">
                <p className="text-yellow-300 font-bold">09:00 AM</p>
                <p className="text-slate-200 mt-1">Interactive Smart Periods</p>
              </div>
              <div className="bg-blue-800/60 p-3 rounded-xl border border-blue-700/50">
                <p className="text-yellow-300 font-bold">11:30 AM</p>
                <p className="text-slate-200 mt-1">Fun Activities & Games Recess</p>
              </div>
              <div className="bg-blue-800/60 p-3 rounded-xl border border-blue-700/50">
                <p className="text-yellow-300 font-bold">01:30 PM</p>
                <p className="text-slate-200 mt-1">Closing & Dismissal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Learning Experience Feature Grid */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 border-y border-gray-100">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="bg-blue-100 text-blue-800 text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Where Learning is Fun!
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Co-Curricular & Creative Growth
            </h3>
            <p className="text-gray-500 text-sm">
              Education at Lord Maharshi Gautam English Academy extends beyond writing and reading. We foster comprehensive sensory, creative, and physical health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Visual 1 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-4">
              <div className="bg-blue-50 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center mx-auto">
                <Trophy className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-gray-900 text-sm">Agile Physical Sports</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Sports races, relays, and traditional yoga exercises build physical stamina, motor control, and healthy peer competition.
              </p>
            </div>

            {/* Visual 2 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-4">
              <div className="bg-yellow-50 text-yellow-850 w-12 h-12 rounded-xl flex items-center justify-center mx-auto">
                <Palette className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-gray-900 text-sm">Arts & Clay Crafts</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Nurtures manual dexterity, visual spatial memory, and artistic expressiveness through clay toys and colors.
              </p>
            </div>

            {/* Visual 3 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-4">
              <div className="bg-blue-50 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center mx-auto">
                <Cpu className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-gray-900 text-sm">Smart Projector Labs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Introduces young kids to age-appropriate digital systems, block codes, and digital drawing tools safely.
              </p>
            </div>

            {/* Visual 4 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-4">
              <div className="bg-yellow-50 text-yellow-850 w-12 h-12 rounded-xl flex items-center justify-center mx-auto">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-gray-900 text-sm">Science & Math Fairs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Annual events where children showcase working solar models, algebraic shapes, and regional ecological craft displays.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
