export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: 'Primary' | 'Middle' | 'Administration' | 'Specialist';
  qualification: string;
  experience: string;
  email: string;
  avatar: string;
  bio: string;
}

export interface AcademicProgram {
  id: string;
  name: string;
  classes: string;
  description: string;
  curriculum: string[];
  features: string[];
  icon: string;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Academic' | 'Admission' | 'Activity' | 'Urgent';
  content: string;
  sender: string;
}

export interface AlumniStory {
  id: string;
  name: string;
  batch: string;
  currentRole: string;
  companyOrCollege: string;
  story: string;
  quote: string;
  avatar: string;
}

export interface AdmissionApplication {
  id: string;
  studentName: string;
  dateOfBirth: string;
  gender: string;
  className: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  address: string;
  status: 'Pending' | 'Reviewing' | 'Accepted' | 'Rejected';
  submissionDate: string;
  documentsUploaded: string[];
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent' | 'Late' | 'Excused';
  remarks?: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Graded';
  grade?: string;
  feedback?: string;
  description: string;
}

export interface ReportCardSubject {
  subject: string;
  term1Score: number;
  term2Score: number;
  maxScore: number;
  grade: string;
  remarks: string;
}

export interface FeeInvoice {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  paymentDate?: string;
}
