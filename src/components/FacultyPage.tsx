import React, { useState } from 'react';
import { Search, Mail, Users, Star, Award, ShieldCheck, Heart } from 'lucide-react';
import { FACULTY_DATA } from '../data';
import { FacultyMember } from '../types';

export default function FacultyPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<'All' | 'Administration' | 'Primary' | 'Middle' | 'Specialist'>('All');

  // Filter and Search logic
  const filteredFaculty = FACULTY_DATA.filter((fac) => {
    const matchesDept = selectedDept === 'All' || fac.department === selectedDept;
    const matchesSearch =
      fac.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fac.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fac.qualification.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-16 pb-16 font-sans">
      {/* Header Banner */}
      <section className="bg-blue-950 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto space-y-4 relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-blue-900 border border-blue-800 text-yellow-300 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            Our Educators
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Faculty Directory</h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Meet the experienced, compassionate, and highly dedicated educators leading classes at Lord Maharshi Gautam Academy.
          </p>
        </div>
      </section>

      {/* Directory controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          {/* Search Bar */}
          <div className="relative flex-grow max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search faculty by name, subject, or degree..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs border border-gray-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Department Filter tabs */}
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Administration', 'Primary', 'Middle', 'Specialist'] as const).map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedDept === dept
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-gray-500 hover:text-blue-700 hover:bg-gray-50'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Faculty Grid */}
        {filteredFaculty.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFaculty.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:border-blue-200 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Avatar and metadata */}
                  <div className="flex gap-4 items-center">
                    <img
                      src={fac.avatar}
                      alt={fac.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-gray-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-extrabold text-gray-900 text-base">{fac.name}</h4>
                      <p className="text-blue-700 text-xs font-bold font-mono uppercase tracking-wide">{fac.designation}</p>
                      <span className="inline-block bg-gray-50 border border-gray-100 text-gray-500 font-mono text-[9px] font-bold px-2 py-0.5 rounded-full mt-1.5">
                        {fac.department} Dept
                      </span>
                    </div>
                  </div>

                  {/* Qualification parameters */}
                  <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50 space-y-2 text-xs text-gray-600">
                    <p className="flex items-center gap-1.5 font-semibold text-gray-800">
                      <Award className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                      <span>{fac.qualification}</span>
                    </p>
                    <p className="flex items-center gap-1.5 font-mono text-[10px]">
                      <Star className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                      <span>Experience: {fac.experience} Classroom Excellence</span>
                    </p>
                  </div>

                  {/* Bio statement */}
                  <p className="text-xs text-gray-500 leading-relaxed italic">
                    "{fac.bio}"
                  </p>
                </div>

                {/* Footer contact */}
                <div className="pt-4 border-t border-gray-50 mt-5 flex justify-between items-center text-xs">
                  <a
                    href={`mailto:${fac.email}`}
                    className="text-gray-400 hover:text-blue-700 flex items-center gap-1.5 transition-colors font-mono text-[11px]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {fac.email}
                  </a>
                  <span className="text-[10px] bg-blue-50 text-blue-800 font-bold px-2 py-0.5 rounded font-mono">
                    ACTIVE 🟢
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-gray-100 rounded-3xl space-y-3">
            <Users className="w-12 h-12 text-gray-300 mx-auto" />
            <p className="font-bold text-gray-800 text-base">No educators found</p>
            <p className="text-xs text-gray-400 max-w-xs mx-auto">Try clearing your search filters or modifying key query terms.</p>
          </div>
        )}
      </section>

      {/* Quality commitment */}
      <section className="bg-blue-900 text-white rounded-3xl max-w-7xl mx-auto mx-4 sm:mx-6 lg:mx-8 p-8 md:p-10 shadow-lg relative overflow-hidden border border-blue-800">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-3xl space-y-4 relative z-10">
          <h4 className="font-bold text-yellow-300 text-xs font-mono uppercase tracking-wider flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Safety & Standards Guaranteed
          </h4>
          <h3 className="text-2xl font-extrabold text-white">Our Teacher Recruitment Process</h3>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
            Every faculty member at Lord Maharshi Gautam English Academy undergoes background verification, municipal identity validation, and practical teaching demonstrations overseen by Ashok Kumar Vyas. We invest consistently in monthly pedagogical smart board training workshops.
          </p>
        </div>
      </section>
    </div>
  );
}
