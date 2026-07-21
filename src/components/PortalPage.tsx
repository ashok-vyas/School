import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Users, Calendar, BookOpen, AlertCircle, 
  CheckCircle, Clock, CreditCard, Award, FileText, Send, 
  UploadCloud, ArrowRight, RefreshCw, LogIn, ChevronRight, Check, Play 
} from 'lucide-react';
import { 
  MOCK_PORTAL_STUDENT, MOCK_TEACHER_PORTAL, NOTICES_DATA 
} from '../data';
import { Notice } from '../types';

interface PortalPageProps {
  onAddNotice: (notice: Notice) => void;
}

export default function PortalPage({ onAddNotice }: PortalPageProps) {
  const [userRole, setUserRole] = useState<'guest' | 'student' | 'teacher'>('guest');
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Student states (re-initialized from static mock data, persisted in state)
  const [studentData, setStudentData] = useState(MOCK_PORTAL_STUDENT);
  const [assignments, setAssignments] = useState(MOCK_PORTAL_STUDENT.assignments);
  const [invoices, setInvoices] = useState(MOCK_PORTAL_STUDENT.fees);
  const [attendance, setAttendance] = useState(MOCK_PORTAL_STUDENT.attendanceRecords);
  
  // Interactive Upload states
  const [selectedAsgnId, setSelectedAsgnId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Interactive Payment states
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paySuccess, setPaySuccess] = useState(false);

  // Interactive Leave simulation
  const [leaveDays, setLeaveDays] = useState('1');
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveSubmitted, setLeaveSubmitted] = useState(false);

  // Teacher states
  const [teacherData, setTeacherData] = useState(MOCK_TEACHER_PORTAL);
  const [attendanceList, setAttendanceList] = useState(MOCK_TEACHER_PORTAL.studentsList);
  const [gradingSubmissions, setGradingSubmissions] = useState(MOCK_TEACHER_PORTAL.pendingGradings);
  
  // Teacher Grading inputs
  const [gradingStudent, setGradingStudent] = useState<string | null>(null);
  const [gradingScore, setGradingScore] = useState('A+');
  const [gradingRemarks, setGradingRemarks] = useState('');
  const [gradingSuccess, setGradingSuccess] = useState(false);

  // Teacher post notice inputs
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<'Academic' | 'Admission' | 'Activity' | 'Urgent'>('Academic');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeSuccess, setNoticeSuccess] = useState(false);

  // Leave Simulation logic
  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leaveReason.trim()) return;

    // Append to attendance records as 'Excused'
    const newRecord = {
      date: new Date().toLocaleDateString(),
      status: 'Excused' as const,
      remarks: `Leave Requested: ${leaveReason}`
    };
    
    setAttendance([newRecord, ...attendance]);
    setLeaveSubmitted(true);
    setLeaveReason('');
    setTimeout(() => { setLeaveSubmitted(false); }, 4000);
  };

  // Upload homework simulation
  const handleHomeworkUpload = (asgnId: string) => {
    setIsUploading(true);
    setUploadProgress(10);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Update assignment state to submitted
          setAssignments(prevAsgn => 
            prevAsgn.map(a => a.id === asgnId ? { ...a, status: 'Submitted' } : a)
          );
          setSelectedAsgnId(null);
          return 0;
        }
        return prev + 30;
      });
    }, 4000);
  };

  // Payment simulation
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaying(true);
    
    setTimeout(() => {
      setIsPaying(false);
      setPaySuccess(true);
      
      // Update fee payment state
      if (selectedInvoiceId) {
        setInvoices(prevInv => 
          prevInv.map(inv => inv.id === selectedInvoiceId ? { ...inv, status: 'Paid', paymentDate: new Date().toLocaleDateString() } : inv)
        );
      }
      
      setTimeout(() => {
        setPaySuccess(false);
        setSelectedInvoiceId(null);
      }, 3000);
    }, 2500);
  };

  // Teacher attendance trigger
  const toggleAttendance = (rollNo: string) => {
    setAttendanceList(prevList => 
      prevList.map(stud => {
        if (stud.rollNo === rollNo) {
          const nextStatus = stud.attendance === 'Present' ? 'Absent' : 'Present';
          return { ...stud, attendance: nextStatus };
        }
        return stud;
      })
    );
  };

  // Teacher homework grade submission
  const handleTeacherGrading = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingStudent) return;

    // Update student's local assignments if it's Aarav Sharma
    if (gradingStudent === 'Aarav Sharma') {
      setAssignments(prev => 
        prev.map(asgn => asgn.title.includes('Algebraic') 
          ? { ...asgn, status: 'Graded', grade: gradingScore, feedback: gradingRemarks } 
          : asgn
        )
      );
    }

    setGradingSuccess(true);
    setGradingSubmissions(prev => prev.filter(p => p.student !== gradingStudent));
    
    setTimeout(() => {
      setGradingSuccess(false);
      setGradingStudent(null);
      setGradingRemarks('');
    }, 3000);
  };

  // Teacher Notice submission
  const handlePostNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeContent.trim()) return;

    const newNotice: Notice = {
      id: `note-${Date.now()}`,
      title: noticeTitle,
      date: new Date().toLocaleDateString(),
      category: noticeCategory,
      content: noticeContent,
      sender: teacherData.name
    };

    onAddNotice(newNotice);
    setNoticeSuccess(true);
    
    // Clear
    setNoticeTitle('');
    setNoticeContent('');

    setTimeout(() => {
      setNoticeSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-12 pb-16 font-sans">
      {/* Header Panel */}
      <section className="bg-blue-950 text-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-blue-900 border border-blue-800 text-yellow-300 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" />
              LMG Digital Gateway
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Interactive School Portal</h2>
            <p className="text-slate-200 text-sm max-w-xl">
              Log in to access your child's grades, mark attendance logs, upload curriculum home assignments, or process term activities fees online.
            </p>
          </div>

          {userRole !== 'guest' && (
            <button
              onClick={() => { setUserRole('guest'); setActiveTab('dashboard'); }}
              className="bg-white/10 hover:bg-white/15 text-white font-mono text-xs font-bold px-4 py-2.5 rounded-xl border border-white/20 active:scale-95 transition-all cursor-pointer"
            >
              ➔ Log Out Portal
            </button>
          )}
        </div>
      </section>

      {/* PORTAL GATEWAY: GUEST SCREEN */}
      {userRole === 'guest' && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <h3 className="text-blue-900 text-xs uppercase font-mono font-bold tracking-widest">Select Portal Account</h3>
            <p className="text-2xl font-extrabold text-gray-900">Explore Interactive School Dashboards</p>
            <p className="text-gray-500 text-xs sm:text-sm max-w-lg mx-auto">
              Our school portal is configured with realistic profiles to demonstrate daily student-parent interactions and teaching administrative workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Student Parent Card */}
            <div 
              onClick={() => { setUserRole('student'); setActiveTab('dashboard'); }}
              className="bg-white rounded-3xl border-2 border-gray-100 hover:border-blue-600 cursor-pointer p-8 shadow-sm hover:shadow-md transition-all text-center space-y-6 group"
            >
              <div className="bg-blue-50 text-blue-700 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-inner group-hover:scale-105 transition-transform">
                <Users className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="font-extrabold text-gray-900 text-lg group-hover:text-blue-800 transition-colors">
                  Parent / Student Portal
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Access "Aarav Sharma" (Class 7th) mock portal. Check attendance records (92.5%), inspect digital results cards, submit homework files, or simulate term fee payments.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 group-hover:underline">
                Enter Parent Terminal <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Teacher Card */}
            <div 
              onClick={() => { setUserRole('teacher'); setActiveTab('dashboard'); }}
              className="bg-white rounded-3xl border-2 border-gray-100 hover:border-blue-600 cursor-pointer p-8 shadow-sm hover:shadow-md transition-all text-center space-y-6 group"
            >
              <div className="bg-yellow-50 text-yellow-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto shadow-inner group-hover:scale-105 transition-transform">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="font-extrabold text-gray-900 text-lg group-hover:text-blue-800 transition-colors">
                  Teacher Portal
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Access "Mrs. Sunita Sen" teacher cockpit. Take daily student rolls, review and grade pending student mathematics uploads, or post urgent school-wide announcements.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 group-hover:underline">
                Enter Teacher Terminal <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PORTAL: STUDENT PARENT VIEW */}
      {userRole === 'student' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Student Navigation Panel */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-blue-900 text-white p-6 rounded-2xl space-y-3.5 shadow-sm border border-blue-800">
              <div className="flex gap-3 items-center">
                <div className="bg-blue-800 text-yellow-300 p-2 rounded-xl">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white leading-tight">{studentData.name}</h4>
                  <p className="text-[10px] text-slate-300 font-mono">{studentData.className} • Roll {studentData.rollNo}</p>
                </div>
              </div>
              <div className="text-[10px] font-mono border-t border-blue-800 pt-3 flex justify-between text-slate-200">
                <span>House: {studentData.house}</span>
              </div>
            </div>

            {/* Student tabs list */}
            <div className="space-y-1 bg-white border border-gray-100 p-2 rounded-2xl">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: Users },
                { id: 'attendance', label: 'Attendance Calendar', icon: Calendar },
                { id: 'homework', label: 'Homework & Uploads', icon: BookOpen },
                { id: 'results', label: 'Report Results', icon: Award },
                { id: 'fees', label: 'Term Fee Invoices', icon: CreditCard }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-800'
                        : 'text-gray-500 hover:text-blue-700 hover:bg-gray-50/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Student Tab Contents */}
          <div className="lg:col-span-9 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {/* Student Tab 1: Dashboard overview */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-gray-900">Welcome back, Aarav!</h3>
                  <p className="text-xs text-gray-500">Here are your current term visual metrics at Lord Maharshi Gautam English Academy.</p>
                </div>

                {/* Grid stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Attendance ring */}
                  <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold">Attendance Rate</p>
                      <p className="text-2xl font-extrabold text-blue-950 mt-1">{studentData.attendancePercentage}%</p>
                      <p className="text-[10px] text-blue-700 font-semibold mt-1">Excellent (Target: 85%)</p>
                    </div>
                    <div className="w-12 h-12 rounded-full border-4 border-blue-700 border-t-transparent animate-spin-slow"></div>
                  </div>

                  {/* Fee status */}
                  <div className="bg-yellow-50/50 border border-yellow-100 rounded-2xl p-5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold">Term 2 Fee Status</p>
                      <p className="text-2xl font-extrabold text-yellow-950 mt-1">PAID</p>
                      <p className="text-[10px] text-yellow-700 font-semibold mt-1">Receipt Ref #LMG-3942</p>
                    </div>
                    <CheckCircle className="w-10 h-10 text-blue-600" />
                  </div>

                  {/* Pending assignments */}
                  <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold">Pending Homework</p>
                      <p className="text-2xl font-extrabold text-rose-950 mt-1">
                        {assignments.filter(a => a.status === 'Pending').length} Active
                      </p>
                      <p className="text-[10px] text-rose-700 font-semibold mt-1">Due soon!</p>
                    </div>
                    <AlertCircle className="w-10 h-10 text-rose-600" />
                  </div>
                </div>

                {/* Important Alert box */}
                <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl flex gap-4 items-start">
                  <div className="bg-yellow-100 text-yellow-805 p-2 rounded-xl shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <h4 className="font-extrabold text-gray-900">Session Announcement: Smart Classroom Lessons</h4>
                    <p className="text-gray-500 leading-relaxed">
                      LMG Academy starts visual storytelling classes in English literature this Monday. Please ensure your homework exercises in verbs are submitted online for grading by Saturday evening.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Student Tab 2: Attendance Calendar */}
            {activeTab === 'attendance' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-extrabold text-gray-900">Attendance Log</h3>
                    <p className="text-xs text-gray-500">Showing complete class records for July 2026 term.</p>
                  </div>
                  
                  {/* Leave form modal trigger or leave request panel */}
                  <span className="bg-blue-100 text-blue-800 text-xs font-mono font-bold px-3 py-1 rounded-full uppercase">
                    Rate: {studentData.attendancePercentage}%
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Attendance List */}
                  <div className="lg:col-span-7 space-y-3 max-h-96 overflow-y-auto pr-2">
                    {attendance.map((rec, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3.5 bg-gray-50/50 rounded-xl border border-gray-100 text-xs">
                        <div className="space-y-1">
                          <p className="font-bold text-gray-900 font-mono">{rec.date}</p>
                          {rec.remarks && <p className="text-[10px] text-gray-500 italic">{rec.remarks}</p>}
                        </div>
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                          rec.status === 'Present'
                            ? 'bg-blue-50 text-blue-700'
                            : rec.status === 'Absent'
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-yellow-50 text-yellow-800'
                        }`}>
                          {rec.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Request Leave Simulation Form */}
                  <div className="lg:col-span-5 bg-white border border-gray-100 rounded-2xl p-5 space-y-4">
                    <h4 className="font-extrabold text-gray-900 text-xs uppercase font-mono text-blue-800">
                      Submit Student Leave Note
                    </h4>
                    
                    <form onSubmit={handleLeaveSubmit} className="space-y-3.5 text-xs">
                      <div className="space-y-1.5">
                        <label className="font-bold text-gray-700">Days of Leave Required</label>
                        <select 
                          value={leaveDays} 
                          onChange={(e) => setLeaveDays(e.target.value)}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2 bg-white"
                        >
                          <option value="1">1 Day</option>
                          <option value="2">2 Days</option>
                          <option value="3">3 Days (Requires Doctor slip)</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="font-bold text-gray-700">Reason of Leave *</label>
                        <textarea
                          required
                          rows={2}
                          placeholder="e.g. Fever / Urgent family travel to Pali"
                          value={leaveReason}
                          onChange={(e) => setLeaveReason(e.target.value)}
                          className="w-full border border-gray-200 rounded-xl px-3 py-2.5"
                        />
                      </div>

                      {leaveSubmitted && (
                        <p className="text-blue-700 font-bold text-[11px] bg-blue-50 p-2 rounded-lg">
                          ✓ Leave requested submitted! Added to attendance log.
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Send Note to Principal
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* Student Tab 3: Homework uploads */}
            {activeTab === 'homework' && (
              <div className="space-y-8">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-gray-900">Assignments Locker</h3>
                  <p className="text-xs text-gray-500">Manage pending homework submissions and check teacher grading marks.</p>
                </div>

                <div className="space-y-5">
                  {assignments.map((asgn) => (
                    <div 
                      key={asgn.id} 
                      className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm space-y-4"
                    >
                      <div className="flex justify-between items-start gap-2 border-b border-gray-50 pb-3">
                        <div>
                          <span className="bg-blue-100 text-blue-800 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                            {asgn.subject}
                          </span>
                          <h4 className="font-extrabold text-gray-900 text-sm mt-1.5">{asgn.title}</h4>
                        </div>

                        <span className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase ${
                          asgn.status === 'Graded'
                            ? 'bg-blue-50 text-blue-700 border border-blue-100'
                            : asgn.status === 'Submitted'
                            ? 'bg-yellow-50 text-yellow-800 border border-yellow-100 animate-pulse'
                            : 'bg-rose-50 text-rose-700 border border-rose-100'
                        }`}>
                          {asgn.status}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 leading-relaxed">
                        {asgn.description}
                      </p>

                      {/* Display grading results if graded */}
                      {asgn.status === 'Graded' && (
                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100/50 space-y-2 text-xs">
                          <p className="font-bold text-blue-950 flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-yellow-500" /> Grade Secured: {asgn.grade}
                          </p>
                          <p className="text-gray-500 leading-relaxed italic">
                            Feedback: "{asgn.feedback}"
                          </p>
                        </div>
                      )}

                      {/* Action buttons */}
                      {asgn.status === 'Pending' && (
                        <div className="flex justify-end gap-2 text-xs font-bold">
                          {selectedAsgnId === asgn.id ? (
                            <div className="w-full bg-gray-50 p-4 rounded-xl border border-dashed border-gray-200 text-center space-y-3">
                              {isUploading ? (
                                <div className="space-y-2">
                                  <p className="text-[11px] font-mono text-gray-500">Uploading photo/model file: {uploadProgress}%</p>
                                  <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-blue-700 h-full transition-all" style={{ width: `${uploadProgress}%` }}></div>
                                  </div>
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  <p className="text-[11px] text-gray-600">Select simulated exercise document sheet photo:</p>
                                  <div className="flex justify-center gap-2 font-sans">
                                    <button 
                                      onClick={() => handleHomeworkUpload(asgn.id)}
                                      className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg cursor-pointer"
                                    >
                                      📄 Submit "math_ex4.jpg"
                                    </button>
                                    <button 
                                      onClick={() => setSelectedAsgnId(null)}
                                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <button
                              onClick={() => setSelectedAsgnId(asgn.id)}
                              className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                            >
                              <UploadCloud className="w-3.5 h-3.5" />
                              Upload Solved Homework Sheet
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Student Tab 4: Results report card */}
            {activeTab === 'results' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-extrabold text-gray-900">Term Digital Report</h3>
                    <p className="text-xs text-gray-500">Showing cumulative scores for Academic Session 2025-26.</p>
                  </div>
                  <button 
                    onClick={() => window.print()}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" /> Print Report Sheet
                  </button>
                </div>

                {/* Digital Sheet */}
                <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-inner">
                  <div className="bg-blue-900 text-white p-5 text-center font-mono space-y-1">
                    <p className="font-extrabold text-base uppercase">LORD MAHARSHI GAUTAM ACADEMY</p>
                    <p className="text-blue-300 text-[10px]">RAMNAGAR PALI • PROGRESS REPORT SHEET</p>
                  </div>

                  <table className="w-full text-left text-xs font-semibold">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 font-mono uppercase tracking-wider text-[9px] border-b border-gray-100">
                        <th className="p-4">Subjects Studied</th>
                        <th className="p-4">Term 1 (100)</th>
                        <th className="p-4">Term 2 (100)</th>
                        <th className="p-4">Final Grade</th>
                        <th className="p-4 hidden sm:table-cell">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {studentData.reportCard.map((card, index) => (
                        <tr key={index} className="hover:bg-gray-50/20">
                          <td className="p-4 font-bold text-gray-900">{card.subject}</td>
                          <td className="p-4 text-gray-600">{card.term1Score}</td>
                          <td className="p-4 text-blue-800">{card.term2Score}</td>
                          <td className="p-4 font-extrabold text-blue-700">{card.grade}</td>
                          <td className="p-4 text-xs text-gray-500 hidden sm:table-cell italic">"{card.remarks}"</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Student Tab 5: Fee invoice pay panel */}
            {activeTab === 'fees' && (
              <div className="space-y-8">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-gray-900">Term Dues & Payment Panel</h3>
                  <p className="text-xs text-gray-500">Pay activities, computer lab, or school transport dues online instantly.</p>
                </div>

                <div className="space-y-4">
                  {invoices.map((inv) => (
                    <div 
                      key={inv.id}
                      className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-blue-100 transition-colors"
                    >
                      <div className="space-y-1.5">
                        <h4 className="font-extrabold text-gray-900 text-sm">{inv.title}</h4>
                        <p className="text-xs text-gray-400 font-mono flex items-center gap-1.5">
                          <span>Amount: ₹{inv.amount}</span>
                          <span>•</span>
                          <span>Due date: {inv.dueDate}</span>
                          {inv.paymentDate && (
                            <>
                              <span>•</span>
                              <span className="text-blue-700 font-semibold font-sans bg-blue-50 px-2 py-0.5 rounded">
                                Paid on: {inv.paymentDate}
                              </span>
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          inv.status === 'Paid'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-rose-50 text-rose-700 animate-pulse'
                        }`}>
                          {inv.status}
                        </span>

                        {inv.status === 'Unpaid' && (
                          <button
                            onClick={() => setSelectedInvoiceId(inv.id)}
                            className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1 shadow-sm cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            Simulate Payment
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mock Payment Gateway Modal Simulation */}
                {selectedInvoiceId && (
                  <div className="bg-gray-50 border-2 border-blue-800 rounded-3xl p-6 sm:p-8 space-y-6 relative">
                    <button 
                      onClick={() => setSelectedInvoiceId(null)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 text-sm font-bold cursor-pointer"
                    >
                      X Close Window
                    </button>

                    <div className="text-center space-y-1">
                      <h4 className="font-extrabold text-gray-900 text-base">LMG Digital Payment Gateway</h4>
                      <p className="text-[10px] font-mono text-gray-500 uppercase">Secure simulated check-out</p>
                    </div>

                    <form onSubmit={handlePaymentSubmit} className="space-y-4 max-w-sm mx-auto text-xs font-semibold">
                      <div className="bg-white p-4 rounded-xl border border-gray-100 text-center font-mono">
                        <p className="text-gray-400 text-[10px] uppercase">Transaction Amount</p>
                        <p className="text-2xl font-extrabold text-blue-950 mt-1">
                          ₹{invoices.find(inv => inv.id === selectedInvoiceId)?.amount}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-gray-700">Select Payment Method</label>
                        <div className="grid grid-cols-2 gap-2 text-center">
                          <label className="bg-white border border-blue-500 rounded-xl p-3 cursor-pointer flex flex-col items-center gap-1.5">
                            <input type="radio" name="payType" defaultChecked className="text-blue-700" />
                            <span>BHIM UPI App</span>
                          </label>
                          <label className="bg-white border border-gray-100 rounded-xl p-3 cursor-pointer flex flex-col items-center gap-1.5 hover:border-blue-200">
                            <input type="radio" name="payType" className="text-blue-700" />
                            <span>Credit Card</span>
                          </label>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-gray-700">UPI Address (e.g. parent@upi)</label>
                        <input
                          type="text"
                          required
                          defaultValue="parent@sbi"
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-center"
                        />
                      </div>

                      {paySuccess && (
                        <p className="text-blue-700 font-bold text-center bg-blue-50 py-2 rounded-xl">
                          ✓ Payment Successful! Invoice has been cleared.
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={isPaying || paySuccess}
                        className="w-full bg-yellow-500 hover:bg-yellow-400 text-blue-950 font-extrabold py-3.5 rounded-xl shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs uppercase"
                      >
                        {isPaying ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" /> Processing UPI Hook...
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" /> Finalize Simulated Payment
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

          </div>
        </section>
      )}

      {/* PORTAL: TEACHER VIEW PANEL */}
      {userRole === 'teacher' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Teacher Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-blue-900 text-white p-6 rounded-2xl space-y-3 shadow-sm border border-blue-800">
              <div className="flex gap-3 items-center">
                <div className="bg-blue-800 text-yellow-300 p-2 rounded-xl">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white leading-tight">{teacherData.name}</h4>
                  <p className="text-[10px] text-slate-300 font-mono">{teacherData.department}</p>
                </div>
              </div>
              <div className="text-[10px] font-mono border-t border-blue-800 pt-3 text-slate-200">
                <span>Classes: {teacherData.classesAssigned.join(' / ')}</span>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="space-y-1 bg-white border border-gray-100 p-2 rounded-2xl">
              {[
                { id: 'dashboard', label: 'Overview Roster', icon: Users },
                { id: 'attendance', label: 'Class Roll Register', icon: Calendar },
                { id: 'grading', label: 'Grading Terminal', icon: Award },
                { id: 'notice', label: 'Publish Global Notice', icon: AlertCircle }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-800'
                        : 'text-gray-500 hover:text-blue-700 hover:bg-gray-50/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Teacher Terminal Content */}
          <div className="lg:col-span-9 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {/* Teacher Dashboard overview */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-gray-900">Educator Command Dashboard</h3>
                  <p className="text-xs text-gray-500">Overview of assigned student metrics for classes 6th to 8th standard.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Assigned Subjects */}
                  <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 space-y-3">
                    <p className="text-[10px] font-mono text-gray-400 uppercase font-bold">Assigned Subjects</p>
                    <div className="flex gap-2">
                      {teacherData.subjects.map((sub, idx) => (
                        <span key={idx} className="bg-blue-700 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Grading queue */}
                  <div className="bg-yellow-50/50 border border-yellow-100 rounded-2xl p-5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 uppercase font-bold">Pending Review Queue</p>
                      <p className="text-2xl font-extrabold text-yellow-950 mt-1">
                        {gradingSubmissions.length} Student Scripts
                      </p>
                      <p className="text-[10px] text-yellow-700 font-semibold mt-1">Needs grading review</p>
                    </div>
                  </div>
                </div>

                {/* Checklist reminder */}
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 text-xs text-gray-600 leading-relaxed">
                  <p className="font-extrabold text-gray-950">📌 Administrative Reminders:</p>
                  <p className="mt-1">
                    Please ensure today's class registers are marked before 02:00 PM. All online graded report card inputs are automatically synchronized into parents dashboard lists instantly.
                  </p>
                </div>
              </div>
            )}

            {/* Teacher Tab 2: Attendance Registry */}
            {activeTab === 'attendance' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-50 pb-4">
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-extrabold text-gray-900">Today's Attendance Register</h3>
                    <p className="text-xs text-gray-500">Toggle roll call for Class 7th Standard below.</p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase">
                    Register: Active
                  </span>
                </div>

                <div className="space-y-3">
                  {attendanceList.map((stud) => (
                    <div 
                      key={stud.rollNo}
                      className="flex justify-between items-center p-3.5 bg-gray-50/50 rounded-xl border border-gray-100 text-xs"
                    >
                      <div>
                        <p className="font-bold text-gray-900">Roll No: {stud.rollNo}</p>
                        <p className="text-[10px] text-gray-500 font-semibold mt-0.5">{stud.name}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                          stud.attendance === 'Present'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}>
                          {stud.attendance}
                        </span>

                        <button
                          onClick={() => toggleAttendance(stud.rollNo)}
                          className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-3 py-1.5 rounded-lg text-[10px] shadow-sm cursor-pointer"
                        >
                          Toggle Status
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Teacher Tab 3: Grading Terminal */}
            {activeTab === 'grading' && (
              <div className="space-y-8">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-gray-900">Evaluation Script Queue</h3>
                  <p className="text-xs text-gray-500">Select submissions below to input term scores and feedback comments.</p>
                </div>

                {gradingSubmissions.length > 0 ? (
                  <div className="space-y-4">
                    {gradingSubmissions.map((sub, idx) => (
                      <div 
                        key={idx}
                        className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-blue-100 transition-all"
                      >
                        <div className="space-y-1.5">
                          <h4 className="font-extrabold text-gray-900 text-sm">{sub.student}</h4>
                          <p className="text-xs text-gray-500 font-mono">
                            Assignment: {sub.assignment} • Submitted on {sub.date}
                          </p>
                        </div>

                        <button
                          onClick={() => setGradingStudent(sub.student)}
                          className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl text-xs flex items-center gap-1 shadow-sm cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5" />
                          Evaluate Script
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 bg-blue-50/50 rounded-2xl border border-dashed border-blue-200 text-xs">
                    <p className="font-bold text-blue-900 text-sm">✓ Scripts evaluation queue cleared!</p>
                    <p className="text-gray-500 mt-1">There are no pending student mathematics or English submissions to evaluate.</p>
                  </div>
                )}

                {/* Grading Modal simulation */}
                {gradingStudent && (
                  <div className="bg-gray-50 border-2 border-blue-800 rounded-3xl p-6 sm:p-8 space-y-6 relative">
                    <button 
                      onClick={() => setGradingStudent(null)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 text-sm font-bold cursor-pointer"
                    >
                      X Close Window
                    </button>

                    <h4 className="font-extrabold text-gray-900 text-base">Grading: {gradingStudent}</h4>

                    <form onSubmit={handleTeacherGrading} className="space-y-4 max-w-sm mx-auto text-xs font-semibold">
                      <div className="space-y-1.5">
                        <label className="text-gray-700">Select Score Grade</label>
                        <select
                          value={gradingScore}
                          onChange={(e) => setGradingScore(e.target.value)}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white"
                        >
                          <option value="A+">A+ (Outstanding, above 95%)</option>
                          <option value="A">A (Excellent, above 90%)</option>
                          <option value="B+">B+ (Very Good)</option>
                          <option value="B">B (Satisfactory)</option>
                          <option value="C">C (Needs revision)</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-gray-700">Educator Feedback Comments</label>
                        <textarea
                          required
                          rows={2}
                          placeholder="e.g. Excellent grasp of concepts. Watch algebraic variables in step #3."
                          value={gradingRemarks}
                          onChange={(e) => setGradingRemarks(e.target.value)}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3"
                        />
                      </div>

                      {gradingSuccess && (
                        <p className="text-blue-700 font-bold text-center bg-blue-50 py-2 rounded-xl">
                          ✓ Grade published! Added to student's results card.
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full bg-blue-700 hover:bg-blue-800 text-white font-extrabold py-3.5 rounded-xl transition-all shadow cursor-pointer text-xs uppercase"
                      >
                        Publish Evaluated Grade
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* Teacher Tab 4: Post global notice */}
            {activeTab === 'notice' && (
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-gray-900">Publish Global School Notice</h3>
                  <p className="text-xs text-gray-500">Post urgent homework, sports events, or session details directly to the homepage.</p>
                </div>

                <form onSubmit={handlePostNotice} className="space-y-4 max-w-md text-xs font-semibold">
                  <div className="space-y-1.5">
                    <label className="text-gray-700">Notice Heading / Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Smart Screen Class Time Adjustment"
                      value={noticeTitle}
                      onChange={(e) => setNoticeTitle(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-gray-700">Category *</label>
                      <select
                        value={noticeCategory}
                        onChange={(e) => setNoticeCategory(e.target.value as any)}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Academic">Academic</option>
                        <option value="Admission">Admission</option>
                        <option value="Activity">Activity / Sports</option>
                        <option value="Urgent">Urgent Alert</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-gray-700">Publish Date</label>
                      <input
                        type="text"
                        disabled
                        value={new Date().toLocaleDateString()}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 text-gray-400 font-mono text-center"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-gray-700">Notice Content details *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Detail the announcement timings, classes affected, and direct parent notes..."
                      value={noticeContent}
                      onChange={(e) => setNoticeContent(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {noticeSuccess && (
                    <p className="text-blue-700 font-bold bg-blue-50 py-2.5 px-4 rounded-xl border border-blue-100 flex items-center gap-1.5 animate-pulse">
                      ✓ Published Live! This notice has been appended to the website's main announcements wall.
                    </p>
                  )}

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3.5 rounded-xl text-xs flex items-center gap-1.5 shadow cursor-pointer hover:shadow-lg active:scale-95"
                    >
                      <Send className="w-4 h-4" />
                      Publish Notice Live
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </section>
      )}
    </div>
  );
}
