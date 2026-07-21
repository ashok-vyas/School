import React, { useState, useEffect } from 'react';
import { Calendar, CheckSquare, Users, FileText, Sparkles, Send, CheckCircle2, Search, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { SCHOOL_DETAILS, FEE_STRUCTURE } from '../data';
import { AdmissionApplication } from '../types';

export default function AdmissionsPage() {
  const [activeSubTab, setActiveSubTab] = useState<'apply' | 'fees' | 'track'>('apply');
  
  // Application Form Steps
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    gender: 'Male',
    className: 'Nursery',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    address: '',
    agreedToTerms: false
  });

  const [documentChecklist, setDocumentChecklist] = useState({
    birthCertificate: false,
    aadhaarCard: false,
    transferCertificate: false,
    passportPhoto: false
  });

  // Submitted Applications stored in local state + localStorage
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  
  // Tracking
  const [trackId, setTrackId] = useState('');
  const [searchedApplication, setSearchedApplication] = useState<AdmissionApplication | null>(null);
  const [searchError, setSearchError] = useState('');

  // Load existing applications
  useEffect(() => {
    const saved = localStorage.getItem('lmg_applications');
    if (saved) {
      try {
        setApplications(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckChange = (name: keyof typeof documentChecklist) => {
    setDocumentChecklist(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    if (!formData.studentName || !formData.dateOfBirth || !formData.parentName || !formData.parentPhone) {
      alert('Please fill in all required fields marked with *');
      return;
    }

    const newAppId = `LMG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newApp: AdmissionApplication = {
      id: newAppId,
      studentName: formData.studentName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      className: formData.className,
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
      parentEmail: formData.parentEmail || 'not-provided@lmg.org',
      address: formData.address,
      status: 'Reviewing',
      submissionDate: new Date().toLocaleDateString(),
      documentsUploaded: Object.keys(documentChecklist).filter(key => documentChecklist[key as keyof typeof documentChecklist])
    };

    const updated = [...applications, newApp];
    setApplications(updated);
    localStorage.setItem('lmg_applications', JSON.stringify(updated));
    setSubmittedId(newAppId);
    setStep(5); // Show Success Screen
  };

  const handleSearchApp = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    setSearchedApplication(null);

    if (!trackId.trim()) {
      setSearchError('Please enter a valid Application ID');
      return;
    }

    const found = applications.find(app => app.id.toLowerCase() === trackId.trim().toLowerCase());
    if (found) {
      setSearchedApplication(found);
    } else {
      // Check if it is a fallback demo application
      if (trackId.trim().toUpperCase() === 'LMG-2026-DEMO') {
        setSearchedApplication({
          id: 'LMG-2026-DEMO',
          studentName: 'Chirag Vyas',
          dateOfBirth: '2020-05-12',
          gender: 'Male',
          className: 'Class 1st',
          parentName: 'Ashok Kumar Vyas',
          parentPhone: '9269347074',
          parentEmail: 'ashok.vyas786@gmail.com',
          address: 'Ramnagar, Pali',
          status: 'Accepted',
          submissionDate: '2026-07-10',
          documentsUploaded: ['birthCertificate', 'aadhaarCard', 'passportPhoto']
        });
      } else {
        setSearchError('Application ID not found. Tip: Try searching for "LMG-2026-DEMO"');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      studentName: '',
      dateOfBirth: '',
      gender: 'Male',
      className: 'Nursery',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
      address: '',
      agreedToTerms: false
    });
    setDocumentChecklist({
      birthCertificate: false,
      aadhaarCard: false,
      transferCertificate: false,
      passportPhoto: false
    });
    setStep(1);
    setSubmittedId(null);
  };

  return (
    <div className="space-y-16 pb-16 font-sans">
      {/* Header Banner */}
      <section className="bg-blue-950 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto space-y-4 relative z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-blue-900 border border-blue-800 text-yellow-300 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5" />
            Admissions Hub
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Enrollment Center</h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Secure your child's brilliant academic start for {SCHOOL_DETAILS.session}. Our online registration portal is quick, transparent, and completely offline-persisted.
          </p>
        </div>
      </section>

      {/* Sub Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex border-b border-gray-100 pb-px gap-2">
          <button
            onClick={() => setActiveSubTab('apply')}
            className={`px-5 py-3 rounded-t-xl text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'apply'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-gray-500 hover:text-blue-700 hover:bg-gray-50'
            }`}
          >
            1. Registration Form
          </button>
          
          <button
            onClick={() => setActiveSubTab('fees')}
            className={`px-5 py-3 rounded-t-xl text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'fees'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-gray-500 hover:text-blue-700 hover:bg-gray-50'
            }`}
          >
            2. Fee Structure
          </button>

          <button
            onClick={() => setActiveSubTab('track')}
            className={`px-5 py-3 rounded-t-xl text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'track'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-gray-500 hover:text-blue-700 hover:bg-gray-50'
            }`}
          >
            3. Track Status
          </button>
        </div>

        {/* Content Area */}
        <div className="mt-8">
          {/* Tab 1: Apply online form stepper */}
          {activeSubTab === 'apply' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column: Guidelines */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                  <h4 className="font-extrabold text-gray-900 text-sm uppercase font-mono text-blue-800 tracking-wider">
                    Registration Guidelines
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Please follow the instructions below to successfully apply for admissions:
                  </p>
                  
                  <ul className="space-y-3.5 text-xs text-gray-700">
                    <li className="flex gap-2">
                      <span className="font-mono font-bold bg-blue-50 text-blue-700 w-5 h-5 rounded-full flex items-center justify-center shrink-0">1</span>
                      <span>Enter full legal student name as printed in their municipal Birth Certificate or Aadhaar.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-mono font-bold bg-blue-50 text-blue-700 w-5 h-5 rounded-full flex items-center justify-center shrink-0">2</span>
                      <span>Double check parent mobile numbers. All direct admission updates are sent to these lines.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-mono font-bold bg-blue-50 text-blue-700 w-5 h-5 rounded-full flex items-center justify-center shrink-0">3</span>
                      <span>Tick relevant checkboxes in the document collection checklist for reference.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-900 text-white p-6 rounded-2xl shadow-sm border border-blue-800 space-y-3">
                  <h4 className="font-bold text-yellow-300 text-sm flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    Required Documents Checklist
                  </h4>
                  <p className="text-[11px] text-slate-200">
                    Keep copy scans of the following documents ready for physical submission during interview desk review:
                  </p>
                  <ul className="space-y-2 text-xs font-mono text-slate-100">
                    <li>• Municipal Birth Certificate</li>
                    <li>• Student Passport Photos (4)</li>
                    <li>• Parents/Guardian Identification Card</li>
                    <li>• Previous School Report Sheet (if applicable)</li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Multi-step Form */}
              <div className="lg:col-span-8 bg-white border border-gray-100 shadow-sm rounded-3xl p-6 sm:p-10">
                
                {/* Form Progress Indicator */}
                {step < 5 && (
                  <div className="flex justify-between items-center mb-8 border-b border-gray-50 pb-4 font-mono text-[10px] text-gray-400">
                    <span className={`font-bold ${step >= 1 ? 'text-blue-700' : ''}`}>1. Student Profile</span>
                    <span className="text-gray-300">➔</span>
                    <span className={`font-bold ${step >= 2 ? 'text-blue-700' : ''}`}>2. Parent Contact</span>
                    <span className="text-gray-300">➔</span>
                    <span className={`font-bold ${step >= 3 ? 'text-blue-700' : ''}`}>3. Document Checklist</span>
                    <span className="text-gray-300">➔</span>
                    <span className={`font-bold ${step >= 4 ? 'text-blue-700' : ''}`}>4. Confirm & Send</span>
                  </div>
                )}

                {/* Step 1: Student Details */}
                {step === 1 && (
                  <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-gray-900 text-lg">Student Profile Details</h3>
                      <p className="text-xs text-gray-500">Provide the fundamental identity details of the student candidate.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">Student Full Name *</label>
                        <input
                          type="text"
                          required
                          name="studentName"
                          placeholder="e.g. Chirag Vyas"
                          value={formData.studentName}
                          onChange={handleInputChange}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">Class Applied For *</label>
                        <select
                          name="className"
                          value={formData.className}
                          onChange={handleInputChange}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Nursery">Nursery / Play-way</option>
                          <option value="LKG">L.K.G.</option>
                          <option value="UKG">U.K.G.</option>
                          <option value="Class 1st">Class 1st</option>
                          <option value="Class 2nd">Class 2nd</option>
                          <option value="Class 3rd">Class 3rd</option>
                          <option value="Class 4th">Class 4th</option>
                          <option value="Class 5th">Class 5th</option>
                          <option value="Class 6th">Class 6th</option>
                          <option value="Class 7th">Class 7th</option>
                          <option value="Class 8th">Class 8th</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">Date of Birth *</label>
                        <input
                          type="date"
                          required
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleInputChange}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">Gender *</label>
                        <div className="flex gap-4 pt-2">
                          {['Male', 'Female', 'Other'].map(g => (
                            <label key={g} className="flex items-center gap-1.5 text-xs text-gray-700 font-semibold cursor-pointer">
                              <input
                                type="radio"
                                name="gender"
                                value={g}
                                checked={formData.gender === g}
                                onChange={handleInputChange}
                                className="text-blue-700 focus:ring-blue-500"
                              />
                              {g}
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="submit"
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-1 shadow transition-colors cursor-pointer"
                      >
                        Proceed to Parent Contact
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )}

                {/* Step 2: Parent details */}
                {step === 2 && (
                  <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-gray-900 text-lg">Parent / Guardian Contact</h3>
                      <p className="text-xs text-gray-500">Provide verified contact details to receive application review logs.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">Parent/Guardian Full Name *</label>
                        <input
                          type="text"
                          required
                          name="parentName"
                          placeholder="e.g. Rajesh Sharma"
                          value={formData.parentName}
                          onChange={handleInputChange}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-700">Parent Contact Mobile *</label>
                        <input
                          type="tel"
                          required
                          name="parentPhone"
                          placeholder="e.g. 9269347074"
                          value={formData.parentPhone}
                          onChange={handleInputChange}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-bold text-gray-700">Email Address (Optional)</label>
                        <input
                          type="email"
                          name="parentEmail"
                          placeholder="e.g. parent@example.com"
                          value={formData.parentEmail}
                          onChange={handleInputChange}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-bold text-gray-700">Residential Address *</label>
                        <textarea
                          required
                          name="address"
                          rows={2}
                          placeholder="Provide local residential details in Ramnagar, Pali Rajasthan"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-5 py-3 rounded-xl text-xs transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      
                      <button
                        type="submit"
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-1 shadow transition-colors cursor-pointer"
                      >
                        Proceed to Documents Checklist
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )}

                {/* Step 3: Document Checklist reference */}
                {step === 3 && (
                  <form onSubmit={(e) => { e.preventDefault(); setStep(4); }} className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-gray-900 text-lg">Identity Document Checklist</h3>
                      <p className="text-xs text-gray-500">Tick the scanned physical documents you can present during classroom interview tours:</p>
                    </div>

                    <div className="space-y-3 bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      {[
                        { key: 'birthCertificate', label: 'Municipal Birth Certificate of Candidate' },
                        { key: 'aadhaarCard', label: 'Government Aadhaar Card of Candidate' },
                        { key: 'transferCertificate', label: 'Previous school Transfer Certificate (TC, if applicable)' },
                        { key: 'passportPhoto', label: '4 Passport-sized color photos of student' }
                      ].map(doc => (
                        <label key={doc.key} className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-gray-100 cursor-pointer text-xs font-semibold text-gray-700 hover:border-blue-200">
                          <input
                            type="checkbox"
                            checked={documentChecklist[doc.key as keyof typeof documentChecklist]}
                            onChange={() => handleCheckChange(doc.key as keyof typeof documentChecklist)}
                            className="rounded text-blue-700 focus:ring-blue-500"
                          />
                          <span>{doc.label}</span>
                        </label>
                      ))}
                    </div>

                    <div className="pt-4 flex justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-5 py-3 rounded-xl text-xs transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      
                      <button
                        type="submit"
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-1 shadow transition-colors cursor-pointer"
                      >
                        Proceed to Final Review
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )}

                {/* Step 4: Final Confirmation */}
                {step === 4 && (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-gray-900 text-lg">Verify & Confirm Details</h3>
                      <p className="text-xs text-gray-500">Please review all parameters before finalizing submittal registration.</p>
                    </div>

                    <div className="bg-blue-50/50 rounded-2xl border border-blue-100 p-5 space-y-4 text-xs">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-400 font-mono text-[10px] uppercase">Student Name</p>
                          <p className="font-extrabold text-gray-900">{formData.studentName}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 font-mono text-[10px] uppercase">Class Applied</p>
                          <p className="font-extrabold text-blue-800">{formData.className}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 font-mono text-[10px] uppercase">Date of Birth</p>
                          <p className="font-extrabold text-gray-900">{formData.dateOfBirth}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 font-mono text-[10px] uppercase">Parent Name</p>
                          <p className="font-extrabold text-gray-900">{formData.parentName}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 font-mono text-[10px] uppercase">Parent Mobile</p>
                          <p className="font-extrabold text-gray-900">{formData.parentPhone}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 font-mono text-[10px] uppercase">Address</p>
                          <p className="font-extrabold text-gray-900 line-clamp-1">{formData.address}</p>
                        </div>
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 cursor-pointer text-xs leading-relaxed text-gray-600 font-semibold">
                      <input
                        type="checkbox"
                        required
                        checked={formData.agreedToTerms}
                        onChange={(e) => setFormData(prev => ({ ...prev, agreedToTerms: e.target.checked }))}
                        className="rounded text-blue-700 mt-0.5 focus:ring-blue-500"
                      />
                      <span>I declare that all details furnished above are accurate to my best understanding. I look forward to touring the academy.</span>
                    </label>

                    <div className="pt-4 flex justify-between font-mono">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-5 py-3 rounded-xl text-xs transition-colors cursor-pointer font-sans"
                      >
                        Back
                      </button>
                      
                      <button
                        type="submit"
                        className="bg-yellow-500 hover:bg-yellow-400 text-blue-950 font-bold px-6 py-3.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer font-sans"
                      >
                        <Send className="w-4 h-4" />
                        Submit Official Application
                      </button>
                    </div>
                  </form>
                )}

                {/* Step 5: Success screen */}
                {step === 5 && (
                  <div className="text-center py-8 space-y-6">
                    <div className="bg-blue-50 text-blue-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-inner animate-pulse">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-blue-900">Application Submitted!</h3>
                      <p className="text-xs text-gray-500 max-w-md mx-auto">
                        Your online application was successfully persisted locally. Copy your Application ID below to track its evaluation progress anytime.
                      </p>
                    </div>

                    <div className="bg-yellow-50 rounded-2xl border-2 border-dashed border-yellow-300 p-5 max-w-sm mx-auto font-mono">
                      <p className="text-yellow-800 text-[10px] font-bold uppercase tracking-wider">Your Application Tracking ID</p>
                      <p className="text-2xl font-extrabold text-blue-950 mt-1">{submittedId}</p>
                    </div>

                    <div className="flex justify-center gap-3 pt-4 font-mono text-xs">
                      <button
                        onClick={() => {
                          if (submittedId) {
                            setTrackId(submittedId);
                            setActiveSubTab('track');
                            // Simulate searching
                            const found = [...applications].find(a => a.id === submittedId);
                            if (found) setSearchedApplication(found);
                          }
                        }}
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-5 py-3 rounded-xl transition-colors cursor-pointer font-sans"
                      >
                        Track Status Now
                      </button>
                      <button
                        onClick={resetForm}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-5 py-3 rounded-xl transition-colors cursor-pointer font-sans"
                      >
                        Apply for Another Child
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* Tab 2: Detailed Fee layout */}
          {activeSubTab === 'fees' && (
            <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-6 sm:p-10 space-y-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-gray-900">Annual Session Fee Guidelines</h3>
                  <p className="text-xs text-gray-500">Transparent fees details for Lord Maharshi Gautam Academy Session 2026-27.</p>
                </div>
                <div className="bg-yellow-50 text-yellow-800 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase border border-yellow-100 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" /> No Hidden Extras
                </div>
              </div>

              {/* Responsive Fee Table */}
              <div className="overflow-x-auto rounded-2xl border border-gray-100">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-blue-50 text-blue-900 font-bold font-mono uppercase tracking-wider">
                      <th className="p-4 border-b border-gray-100">Grade Groups</th>
                      <th className="p-4 border-b border-gray-100">Registration (One-off)</th>
                      <th className="p-4 border-b border-gray-100">Annual Tuition Fee</th>
                      <th className="p-4 border-b border-gray-100">Smart Classroom Visual Lab</th>
                      <th className="p-4 border-b border-gray-100">Activities & Games Fund</th>
                      <th className="p-4 border-b border-gray-100">Total (First Year)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 font-medium">
                    {FEE_STRUCTURE.map((fee, idx) => {
                      const total = fee.registration + fee.tuitionAnnual + fee.smartLabFee + fee.activities;
                      return (
                        <tr key={idx} className="hover:bg-gray-50/50">
                          <td className="p-4 font-bold text-gray-900">{fee.class}</td>
                          <td className="p-4 text-gray-600">₹{fee.registration}</td>
                          <td className="p-4 text-gray-800 font-semibold">₹{fee.tuitionAnnual}</td>
                          <td className="p-4 text-gray-600">₹{fee.smartLabFee}</td>
                          <td className="p-4 text-gray-600">₹{fee.activities}</td>
                          <td className="p-4 text-blue-700 font-extrabold">₹{total}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-2xl border border-gray-100 text-xs">
                <div className="space-y-2">
                  <p className="font-extrabold text-gray-900">💡 Scholarship Waivers available:</p>
                  <p className="text-gray-500 leading-relaxed">
                    We offer custom tuition fee concessions of up to 15% for meritorious students who secure over 90% in state/primary merit checks, and for families who enroll multiple siblings in the LMG Academy.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="font-extrabold text-gray-900">🛡️ Payment Installments:</p>
                  <p className="text-gray-500 leading-relaxed">
                    Fees can be deposited across 3 flexible term installments (July, November, and February) at our local bank partner in Ramnagar, Pali, or directly via our digital school portal.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Track application status */}
          {activeSubTab === 'track' && (
            <div className="max-w-xl mx-auto bg-white border border-gray-100 shadow-sm rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="text-center space-y-2">
                <h3 className="font-extrabold text-gray-900 text-lg">Application Status Tracker</h3>
                <p className="text-xs text-gray-500">Provide your LMG registration ID to review your candidate evaluation status.</p>
              </div>

              <form onSubmit={handleSearchApp} className="flex gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="e.g. LMG-2026-DEMO"
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  className="flex-grow text-xs border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono uppercase font-bold"
                />
                <button
                  type="submit"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-1 shadow cursor-pointer font-sans"
                >
                  <Search className="w-3.5 h-3.5" />
                  Search
                </button>
              </form>

              {searchError && (
                <p className="text-rose-600 text-xs font-semibold text-center font-mono">
                  ⚠️ {searchError}
                </p>
              )}

              {/* Status Display */}
              {searchedApplication && (
                <div className="border border-gray-100 rounded-2xl p-5 space-y-5 bg-gray-50">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <div>
                      <p className="text-[10px] text-gray-400 font-mono uppercase font-bold">Application ID</p>
                      <p className="font-mono font-extrabold text-blue-950">{searchedApplication.id}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-extrabold uppercase ${
                      searchedApplication.status === 'Accepted'
                        ? 'bg-blue-100 text-blue-800'
                        : searchedApplication.status === 'Rejected'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-yellow-100 text-yellow-800 animate-pulse'
                    }`}>
                      {searchedApplication.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                    <div>
                      <p className="text-gray-400 font-mono text-[9px] uppercase">Candidate Name</p>
                      <p className="text-gray-800">{searchedApplication.studentName}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-mono text-[9px] uppercase">Class Applied</p>
                      <p className="text-gray-800">{searchedApplication.className}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-mono text-[9px] uppercase">Parent / Contact</p>
                      <p className="text-gray-800">{searchedApplication.parentName}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 font-mono text-[9px] uppercase">Submission Date</p>
                      <p className="text-gray-800 font-mono">{searchedApplication.submissionDate}</p>
                    </div>
                  </div>

                  {/* Stepper showing status phase */}
                  <div className="pt-4 border-t border-gray-100 space-y-3">
                    <p className="text-xs font-mono font-bold text-gray-400 uppercase">Process Tracker</p>
                    
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <span className="w-5 h-5 rounded-full bg-blue-700 text-white flex items-center justify-center font-mono text-[10px] font-bold shrink-0 mt-0.5">✓</span>
                        <div>
                          <p className="text-xs font-bold text-gray-900">Application Submitted</p>
                          <p className="text-[10px] text-gray-500">Successfully received in local Pali administrative files.</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold shrink-0 mt-0.5 ${
                          searchedApplication.status === 'Reviewing' || searchedApplication.status === 'Accepted'
                            ? 'bg-blue-700 text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}>{searchedApplication.status === 'Accepted' ? '✓' : '2'}</span>
                        <div>
                          <p className="text-xs font-bold text-gray-900">Desk Review Evaluation</p>
                          <p className="text-[10px] text-gray-500">Director checking student criteria and seat limits.</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold shrink-0 mt-0.5 ${
                          searchedApplication.status === 'Accepted'
                            ? 'bg-blue-700 text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}>{searchedApplication.status === 'Accepted' ? '✓' : '3'}</span>
                        <div>
                          <p className="text-xs font-bold text-gray-900">Classroom Interview Call & Seat Granted</p>
                          <p className="text-[10px] text-gray-500">
                            {searchedApplication.status === 'Accepted' 
                              ? 'Approved! Please proceed to pay terms fee at school office.' 
                              : 'Pending approval.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Hint */}
              <div className="bg-yellow-50 p-4 rounded-xl text-[10px] text-yellow-850 leading-relaxed font-semibold">
                📌 Tip: Don't have an application ID? Submit a new one in the "Registration Form" tab above, or type "LMG-2026-DEMO" to check out a mock accepted status!
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
