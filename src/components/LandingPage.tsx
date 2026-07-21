import React, { useState } from 'react';
import { ArrowRight, School, Sparkles, BookOpen, Award, Phone, Calendar, ArrowUpRight, MessageSquare, Heart, MapPin, MonitorPlay } from 'lucide-react';
import { SCHOOL_DETAILS, NOTICES_DATA } from '../data';

interface LandingPageProps {
  onNavigate: (tabId: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);

  const activeNotices = NOTICES_DATA.slice(0, 3); // show top 3 on homepage

  return (
    <div className="space-y-16 pb-16 font-sans">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        {/* Subtle background graphic lines */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-yellow-400 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-800/80 border border-blue-700/60 text-yellow-300 font-mono text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              {SCHOOL_DETAILS.session} Now Open
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white font-sans">
              Lord Maharshi Gautam <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-400">
                English Academy
              </span>
            </h1>

            <p className="text-blue-100/90 text-lg sm:text-xl font-medium italic max-w-2xl mx-auto lg:mx-0">
              "{SCHOOL_DETAILS.tagline}"
            </p>

            <p className="text-blue-200/85 text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
              Offering classes from <strong>Nursery to 8th Standard</strong>. We nurture early intelligence with smart technology, experienced guidance, and exciting co-curricular activities in Pali, Rajasthan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button
                onClick={() => onNavigate('admissions')}
                className="inline-flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-blue-950 font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-yellow-500/20 active:scale-95 transition-all cursor-pointer group"
              >
                Enroll Online Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => onNavigate('academics')}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl active:scale-95 transition-all cursor-pointer"
              >
                Our Curriculum
              </button>
            </div>

            {/* Quick stats / trust signals */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-blue-700/50 max-w-md mx-auto lg:mx-0 text-center">
              <div className="space-y-1">
                <p className="text-yellow-300 font-extrabold text-2xl">Nursery-8</p>
                <p className="text-blue-300 text-xs uppercase font-mono">Comprehensive Grades</p>
              </div>
              <div className="space-y-1 border-x border-blue-700/50">
                <p className="text-yellow-300 font-extrabold text-2xl">100%</p>
                <p className="text-blue-300 text-xs uppercase font-mono">Smart Screen Classroom</p>
              </div>
              <div className="space-y-1">
                <p className="text-yellow-300 font-extrabold text-2xl">15:1</p>
                <p className="text-blue-300 text-xs uppercase font-mono">Care Ratio</p>
              </div>
            </div>
          </div>

          {/* Right Side: Showcase Panel resembling flyer with fun character */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white text-gray-900 rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-yellow-400 max-w-sm mx-auto space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-yellow-400 text-blue-950 font-mono text-[10px] font-bold px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
                Limited Seats
              </div>

              <div className="text-center pb-4 border-b border-gray-100">
                <p className="text-blue-900 font-extrabold text-lg tracking-wider uppercase font-mono">Lord Maharshi Gautam</p>
                <p className="text-gray-500 text-xs font-semibold">Ramnagar Pali (Rajasthan)</p>
              </div>

              {/* Cool sunglasses emoji placeholder aligned with original flyer */}
              <div className="flex flex-col items-center py-2 bg-blue-50/50 rounded-2xl border border-blue-100/60">
                <div className="text-7xl animate-bounce duration-1000 mb-1">😎</div>
                <div className="bg-blue-900 text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wider font-mono">
                  FUN & SMART LEARNING
                </div>
              </div>

              {/* Core Offerings List */}
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                  Classes: Nursery to 8th Standard
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  Smart Learning Environment
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                  Fun Activities & Co-Curricular Games
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                  Spacious Classroom & Play Grounds
                </li>
              </ul>

              {/* Contacts */}
              <div className="bg-blue-900 text-white rounded-xl p-3.5 text-center shadow-md space-y-1">
                <p className="text-[10px] font-mono uppercase tracking-wider text-yellow-300 font-bold">Admissions Helpline</p>
                <p className="font-bold text-base tracking-tight">{SCHOOL_DETAILS.contacts.join(' / ')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-blue-900 text-xs uppercase font-mono font-bold tracking-widest">Why Lord Maharshi Gautam Academy?</h2>
          <p className="text-3xl font-extrabold text-gray-900 tracking-tight">Our Modern Educational Foundations</p>
          <p className="text-gray-500 text-sm sm:text-base">We combine comprehensive child care with innovative technology to make primary learning joyful and dynamic.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all space-y-4">
            <div className="bg-blue-50 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">
              <MonitorPlay className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">Smart Classroom</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Equipped with high-tech multimedia smart visual boards. Lessons in mathematics, sciences, and English phonetics are demonstrated visually so kids understand faster and retain longer.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all space-y-4">
            <div className="bg-yellow-50 text-yellow-800 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">Experienced Faculty</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Educators are certified in modern teaching methodologies, ensuring children get highly supportive personalized care in a low student-to-teacher setting.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all space-y-4">
            <div className="bg-blue-50 text-blue-700 w-12 h-12 rounded-xl flex items-center justify-center shadow-inner">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">Fun & Creative Games</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Sports meets, art and clay modelling workshops, storytelling, and science exhibitions keep minds curious, physically agile, and socially compassionate.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Director Welcome message */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 border-y border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-800 rounded-2xl rotate-3 scale-105 opacity-10"></div>
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=350&h=400"
                alt="Ashok Kumar Vyas"
                className="rounded-2xl shadow-lg border-2 border-white object-cover w-72 h-80 relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-blue-950 font-bold px-4 py-2.5 rounded-xl shadow-md text-xs font-mono uppercase z-20">
                18+ Years Excellence
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-blue-900 font-mono text-xs font-bold uppercase tracking-wider">
              <MessageSquare className="w-3.5 h-3.5 text-yellow-500" />
              Leadership Message
            </div>
            <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Welcome from our Managing Director
            </h3>
            <blockquote className="text-gray-600 text-sm sm:text-base leading-relaxed italic border-l-4 border-blue-600 pl-4 py-1">
              "Our mission at Lord Maharshi Gautam English Academy is to provide qualitative English medium education of international standards right in Ramnagar, Pali. Education is not just about memorizing books; it is about opening the wings of imagination. By introducing smart board displays, games, and customized nursery care, we ensure our young children receive the happiest starting path in life."
            </blockquote>
            <div>
              <p className="font-extrabold text-gray-900 text-base">Mr. Ashok Kumar Vyas</p>
              <p className="text-blue-700 text-xs font-semibold uppercase tracking-wider font-mono">Founder & Managing Director • LMG Academy</p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('faculty')}
                className="inline-flex items-center gap-1.5 text-blue-900 hover:text-blue-700 font-bold text-sm"
              >
                View our academic team
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Active Notice Bulletin */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-gray-100 pb-5">
          <div>
            <h2 className="text-blue-900 text-xs uppercase font-mono font-bold tracking-widest">School Bulletin</h2>
            <p className="text-2xl font-extrabold text-gray-900">Latest Notices & Session Announcements</p>
          </div>
          <button
            onClick={() => onNavigate('admissions')}
            className="text-blue-900 hover:text-blue-700 text-sm font-bold flex items-center gap-1 hover:underline cursor-pointer"
          >
            Check Admissions Schedule
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {activeNotices.map((notice) => (
            <div
              key={notice.id}
              onClick={() => setSelectedNoticeId(selectedNoticeId === notice.id ? null : notice.id)}
              className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-blue-100 cursor-pointer transition-all hover:shadow-md space-y-4 group relative"
            >
              <div className="flex justify-between items-start gap-2">
                <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${
                  notice.category === 'Urgent'
                    ? 'bg-rose-50 text-rose-700 border border-rose-100'
                    : notice.category === 'Admission'
                    ? 'bg-yellow-50 text-yellow-800 border border-yellow-100'
                    : 'bg-blue-50 text-blue-700 border border-blue-100'
                }`}>
                  {notice.category}
                </span>
                <span className="text-gray-400 text-xs font-mono flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {notice.date}
                </span>
              </div>

              <h4 className="font-extrabold text-gray-900 text-base group-hover:text-blue-800 transition-colors">
                {notice.title}
              </h4>

              <p className={`text-xs text-gray-500 leading-relaxed ${selectedNoticeId === notice.id ? '' : 'line-clamp-3'}`}>
                {notice.content}
              </p>

              <div className="flex justify-between items-center pt-2 border-t border-gray-50 text-[11px] text-gray-400 font-mono">
                <span>By: {notice.sender}</span>
                <span className="text-blue-700 font-bold group-hover:underline">
                  {selectedNoticeId === notice.id ? 'Close details' : 'Read full notice'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Map and Contacts Section */}
      <section className="bg-blue-950 text-white rounded-3xl max-w-7xl mx-auto mx-4 sm:mx-6 lg:mx-8 p-8 md:p-12 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
          <div className="space-y-6">
            <div className="bg-yellow-500 text-blue-950 font-bold text-xs uppercase font-mono px-3 py-1 rounded-full w-fit">
              Visitor Center
            </div>
            
            <h3 className="text-3xl font-extrabold text-white tracking-tight">
              Locate Our Campus in Ramnagar, Pali
            </h3>
            
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We welcome parents, alumni, and community guests to visit the Lord Maharshi Gautam English Academy campus. Our administration is happy to offer custom tours of our smart classrooms, computer visual labs, and play areas.
            </p>

            <div className="space-y-3 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-yellow-400" />
                <span>Ramnagar, Pali, Rajasthan 306401</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-yellow-400" />
                <span>{SCHOOL_DETAILS.contacts.join(' / ')}</span>
              </div>
              <div className="flex items-center gap-3">
                <School className="w-4 h-4 text-yellow-400" />
                <span>Instagram: @lmg_englishacademy</span>
              </div>
            </div>

            <div className="bg-blue-900/60 p-4 rounded-xl border border-blue-800 text-xs space-y-1.5 leading-relaxed">
              <p className="font-bold text-yellow-300">💡 Travel Tip & Directions:</p>
              <p>Located in the beautiful Ramnagar locality in Pali. Easily accessible via local auto-rickshaws and cabs. Standard transport maps index LMG English Academy directly.</p>
            </div>
          </div>

          {/* Interactive Mock Map Component with precise design */}
          <div className="bg-white text-gray-900 rounded-2xl p-4 shadow-lg border-2 border-blue-800">
            <div className="flex justify-between items-center mb-3 font-mono text-xs font-semibold text-blue-900 border-b border-gray-100 pb-2">
              <span className="flex items-center gap-1">📍 Ramnagar, Pali Locator</span>
              <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Interactive map view</span>
            </div>
            
            {/* Custom styled vector map visualization */}
            <div className="relative bg-yellow-50/50 rounded-xl h-64 border border-gray-100 overflow-hidden flex flex-col justify-between p-4">
              {/* Map grid lines */}
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              {/* Mock Roads */}
              <div className="absolute top-1/3 left-0 w-full h-4 bg-gray-200/80 -rotate-3"></div>
              <div className="absolute left-1/4 top-0 w-4 h-full bg-gray-200/80 rotate-12"></div>
              
              {/* Landmark items */}
              <div className="absolute top-4 right-10 bg-white shadow-sm border border-gray-100 rounded px-2 py-1 text-[10px] font-semibold text-gray-500">
                Pali Central Bus Stand
              </div>
              
              <div className="absolute bottom-10 left-6 bg-white shadow-sm border border-gray-100 rounded px-2 py-1 text-[10px] font-semibold text-gray-500">
                Ramnagar Market Road
              </div>

              {/* School pin location */}
              <div className="absolute top-[42%] left-[32%] z-10 flex flex-col items-center">
                <div className="bg-blue-900 text-white p-2.5 rounded-full shadow-lg border-2 border-white animate-bounce">
                  <School className="w-5 h-5 text-yellow-400" />
                </div>
                <div className="bg-blue-950 text-white font-mono text-[9px] font-bold px-2 py-1 rounded shadow-md mt-1 border border-blue-800 tracking-wider">
                  LMG ACADEMY 🏫
                </div>
              </div>

              {/* Controls */}
              <div className="mt-auto relative z-20 flex justify-between items-center text-xs">
                <span className="bg-white/90 border border-gray-200 rounded px-2 py-1 text-gray-500 font-mono text-[10px]">
                  Zoom: 16x
                </span>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=Lord+Maharshi+Gautam+English+Academy+Ramnagar+Pali`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-900 hover:bg-blue-800 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm transition-colors cursor-pointer text-[11px]"
                >
                  Open in Google Maps
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
