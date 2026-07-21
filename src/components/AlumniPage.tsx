import React, { useState, useEffect } from 'react';
import { Award, Heart, MessageSquare, Send, Sparkles, CheckCircle, HelpCircle, GraduationCap } from 'lucide-react';
import { ALUMNI_DATA } from '../data';
import { AlumniStory } from '../types';

export default function AlumniPage() {
  const [alumniList, setAlumniList] = useState<AlumniStory[]>([]);
  
  // Registration state
  const [formData, setFormData] = useState({
    name: '',
    batch: 'Class of 2020',
    currentRole: '',
    companyOrCollege: '',
    quote: '',
    story: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('lmg_alumni');
    if (saved) {
      try {
        setAlumniList(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    } else {
      setAlumniList(ALUMNI_DATA);
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.currentRole || !formData.story) {
      alert('Please fill in all required parameters');
      return;
    }

    const newAlum: AlumniStory = {
      id: `alum-${Date.now()}`,
      name: formData.name,
      batch: formData.batch,
      currentRole: formData.currentRole,
      companyOrCollege: formData.companyOrCollege || 'Self-employed / Higher Studies',
      quote: formData.quote || 'Built a strong foundation at Lord Maharshi Gautam Academy.',
      story: formData.story,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200' // fallback profile
    };

    const updated = [newAlum, ...alumniList];
    setAlumniList(updated);
    localStorage.setItem('lmg_alumni', JSON.stringify(updated));
    setSubmitted(true);
    
    // clear form
    setFormData({
      name: '',
      batch: 'Class of 2020',
      currentRole: '',
      companyOrCollege: '',
      quote: '',
      story: ''
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="space-y-16 pb-16 font-sans">
      {/* Header Banner */}
      <section className="bg-blue-950 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto space-y-4 relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-blue-900 border border-blue-800 text-yellow-300 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            Our Legacy
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Alumni News & Stories</h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Celebrating our past students who have soared high, establishing remarkable careers and higher academic milestones across Rajasthan and India.
          </p>
        </div>
      </section>

      {/* Alumni Testimonials wall */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-blue-900 text-xs uppercase font-mono font-bold tracking-widest">Graduates Wall</h3>
          <p className="text-2xl font-extrabold text-gray-900">Success Testimonials From Past Batches</p>
          <p className="text-gray-500 text-xs sm:text-sm">These stories represent the foundational qualities of hard work and values inculcated at LMG Pali.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {alumniList.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm flex flex-col justify-between hover:border-blue-100 hover:shadow-md transition-all relative overflow-hidden group"
            >
              {/* Golden quotes decoration */}
              <div className="absolute -top-4 -right-2 text-9xl text-gray-100 font-serif select-none pointer-events-none opacity-40 group-hover:text-blue-50/50 transition-colors">
                “
              </div>

              <div className="space-y-4 relative z-10">
                <blockquote className="text-blue-950 font-bold text-sm italic leading-relaxed">
                  "{story.quote}"
                </blockquote>
                
                <p className="text-xs text-gray-500 leading-relaxed">
                  {story.story}
                </p>
              </div>

              <div className="flex gap-3.5 items-center pt-5 border-t border-gray-50 mt-6 relative z-10">
                <img
                  src={story.avatar}
                  alt={story.name}
                  className="w-11 h-11 rounded-xl object-cover shrink-0 border border-gray-100"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-extrabold text-gray-900 text-xs">{story.name}</h4>
                  <p className="text-[10px] text-gray-400 font-semibold font-mono">{story.batch}</p>
                  <p className="text-[10px] text-blue-800 font-semibold line-clamp-1">
                    {story.currentRole} at {story.companyOrCollege}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Alumni registration form panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-blue-900 text-white p-8 rounded-3xl space-y-5 shadow-sm border border-blue-800">
            <span className="bg-blue-800 border border-blue-700 text-yellow-300 font-mono text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
              Join the Network
            </span>
            <h3 className="text-xl font-extrabold text-white">LMG Academy Alumni Association</h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              Are you a former student of Lord Maharshi Gautam English Academy, Ramnagar Pali? We would love to hear from you! 
            </p>
            <p className="text-xs text-slate-200 leading-relaxed">
              Registering yourself helps us maintain detailed student histories, coordinate annual alumni mentorship lectures, and invite you to our sports and cultural festivals!
            </p>

            <div className="pt-4 border-t border-blue-800 space-y-2 text-xs font-mono text-slate-100">
              <p>📍 Ramnagar Pali, Rajasthan</p>
              <p>📧 alumni@lmgeacademy.org</p>
            </div>
          </div>
        </div>

        {/* Right Column Interactive Form */}
        <div className="lg:col-span-8 bg-white border border-gray-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-extrabold text-gray-900 text-lg">Alumni Registration Form</h3>
            <p className="text-xs text-gray-500">Provide your basic batch, academic foundation, and current status details.</p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
              
              <div className="space-y-1.5">
                <label className="font-bold text-gray-700">Full Name *</label>
                <input
                  type="text"
                  required
                  name="name"
                  placeholder="e.g. Siddharth Dave"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700">Graduating Batch Year *</label>
                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Class of 2018">Class of 2018 (or older)</option>
                  <option value="Class of 2019">Class of 2019</option>
                  <option value="Class of 2020">Class of 2020</option>
                  <option value="Class of 2021">Class of 2021</option>
                  <option value="Class of 2022">Class of 2022</option>
                  <option value="Class of 2023">Class of 2023</option>
                  <option value="Class of 2024">Class of 2024</option>
                  <option value="Class of 2025">Class of 2025</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700">Current Role / Designation *</label>
                <input
                  type="text"
                  required
                  name="currentRole"
                  placeholder="e.g. Chartered Accountant / IIT Student"
                  value={formData.currentRole}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-700">Current College or Employer</label>
                <input
                  type="text"
                  name="companyOrCollege"
                  placeholder="e.g. ICAI Jaipur / RTU Kota"
                  value={formData.companyOrCollege}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-bold text-gray-700">Brief Headline Quote (e.g., "LMG taught me logical focus")</label>
                <input
                  type="text"
                  name="quote"
                  placeholder="Summarize your academy experience in 1 sentence..."
                  value={formData.quote}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-bold text-gray-700">Your Full Success Story & Memories *</label>
                <textarea
                  required
                  name="story"
                  rows={3}
                  placeholder="Describe your classroom memories, how teachers helped, and how you evolved..."
                  value={formData.story}
                  onChange={handleInputChange}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {submitted && (
              <p className="text-blue-700 font-bold text-xs bg-blue-50 py-2.5 px-4 rounded-xl border border-blue-100 flex items-center gap-1.5 animate-bounce">
                <CheckCircle className="w-4 h-4 animate-spin" /> Registered Successfully! Your story has been posted on the wall.
              </p>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-1.5 shadow transition-all cursor-pointer hover:shadow-lg active:scale-95"
              >
                <Send className="w-4 h-4" />
                Register to Alumni Wall
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
