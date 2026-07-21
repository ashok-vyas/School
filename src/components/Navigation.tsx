import React, { useState } from 'react';
import { Menu, X, GraduationCap, Phone, MapPin, School } from 'lucide-react';
import { SCHOOL_DETAILS } from '../data';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenPortal: () => void;
}

export default function Navigation({ activeTab, setActiveTab, onOpenPortal }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'academics', label: 'Academics' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'faculty', label: 'Faculty' },
    { id: 'alumni', label: 'Alumni News' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-blue-900 text-slate-100 text-xs py-2 px-4 flex flex-col md:flex-row justify-between items-center gap-2 border-b border-blue-800">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-yellow-400" /> {SCHOOL_DETAILS.location}
          </span>
          <span className="hidden md:inline-block">|</span>
          <span className="flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-yellow-400" /> {SCHOOL_DETAILS.contacts.join(' / ')}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-yellow-500 text-blue-950 font-bold px-2 py-0.5 rounded-full animate-pulse text-[10px] tracking-wider uppercase">
            {SCHOOL_DETAILS.session}
          </span>
          <span className="hidden sm:inline">Admissions Open (Nursery to 8th)</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavClick('home')}
            >
              <div className="bg-blue-900 text-white p-2.5 rounded-xl group-hover:bg-blue-800 transition-colors shadow-md">
                <School className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-blue-900 font-bold text-lg md:text-xl tracking-tight leading-tight group-hover:text-blue-700 transition-colors font-sans">
                  Lord Maharshi Gautam
                </h1>
                <p className="text-blue-700 text-xs font-semibold tracking-wider uppercase font-mono">
                  English Academy • Pali
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-900 border-b-2 border-blue-700'
                      : 'text-gray-600 hover:text-blue-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>
              <button
                onClick={onOpenPortal}
                className={`flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-blue-950 px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all duration-200 hover:shadow-lg active:scale-95 cursor-pointer ${
                  activeTab === 'portal' ? 'ring-2 ring-yellow-400 ring-offset-2' : ''
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                School Portal
              </button>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden gap-3">
              <button
                onClick={onOpenPortal}
                className="flex items-center gap-1.5 bg-yellow-500 text-blue-950 px-3.5 py-2 rounded-lg text-xs font-bold shadow-sm hover:bg-yellow-400"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                Portal
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-blue-950 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-100"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-3 shadow-inner">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-900 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-blue-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export function Footer({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const handleFooterNav = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-100 pt-16 pb-8 border-t border-blue-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-800 text-white p-2 rounded-xl">
                <School className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-white font-bold text-lg tracking-tight">Lord Maharshi Gautam</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Serving Ramnagar Pali with premier quality English medium primary education. Creating a nourishing path where learning is creative, active, and fun.
            </p>
            <div className="flex items-center gap-3 text-yellow-400 font-mono text-xs font-semibold bg-blue-950/60 py-2 px-3 rounded-lg border border-blue-900 w-fit">
              <span>{SCHOOL_DETAILS.session}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5 border-b border-blue-800 pb-2">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleFooterNav('home')} className="text-blue-300 hover:text-yellow-400 transition-colors text-left cursor-pointer">
                  • Academic Landing
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('academics')} className="text-blue-300 hover:text-yellow-400 transition-colors text-left cursor-pointer">
                  • Academic Programs
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('admissions')} className="text-blue-300 hover:text-yellow-400 transition-colors text-left cursor-pointer">
                  • Online Admissions
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('faculty')} className="text-blue-300 hover:text-yellow-400 transition-colors text-left cursor-pointer">
                  • Faculty Directory
                </button>
              </li>
              <li>
                <button onClick={() => handleFooterNav('alumni')} className="text-blue-300 hover:text-yellow-400 transition-colors text-left cursor-pointer">
                  • Alumni Achievements
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5 border-b border-blue-800 pb-2">Contact Details</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{SCHOOL_DETAILS.location}, Pin {SCHOOL_DETAILS.pinCode}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <div className="text-slate-300">
                  <p>{SCHOOL_DETAILS.contacts[0]}</p>
                  <p>{SCHOOL_DETAILS.contacts[1]}</p>
                </div>
              </li>
              <li className="flex gap-2.5">
                <School className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">Instagram: @{SCHOOL_DETAILS.instagram}</span>
              </li>
            </ul>
          </div>

          {/* Important Notice Board */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5 border-b border-blue-800 pb-2">Vision Statement</h4>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "To make qualitative education accessible to every student, combining traditional values with modern visual-smart technological facilities, nurturing confident, compassionate leaders of tomorrow."
            </p>
          </div>
        </div>

        {/* Bottom copyright section */}
        <div className="mt-12 pt-8 border-t border-blue-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-mono">
          <p>© 2026 Lord Maharshi Gautam English Academy, Ramnagar Pali. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-[10px]">CLASSES: Nursery to 8th Standard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
