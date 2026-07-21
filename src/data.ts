import { FacultyMember, AcademicProgram, Notice, AlumniStory } from './types';

export const SCHOOL_DETAILS = {
  name: 'Lord Maharshi Gautam English Academy',
  tagline: 'Where Learning is Fun & Future is Bright!',
  session: 'New Session 2026-27',
  location: 'Ramnagar, Pali, Rajasthan, India',
  pinCode: '306401',
  classes: 'Nursery to 8th Standard',
  contacts: ['9269347074', '9413876663'],
  email: 'info@lmgeacademy.org',
  instagram: 'lmg_englishacademy',
  features: [
    'Smart Learning Environment',
    'Fun Activities & Games',
    'Experienced & Dedicated Faculty',
    'Spacious & Safe Campus',
    'Interactive Multi-media Classes',
    'Individual Attention for Every Child'
  ]
};

export const FACULTY_DATA: FacultyMember[] = [
  {
    id: 'fac-1',
    name: 'Mr. Ashok Kumar Vyas',
    designation: 'Founder & Managing Director',
    department: 'Administration',
    qualification: 'M.A., B.Ed. with 18+ Years Excellence',
    experience: '18 Years',
    email: 'director@lmgeacademy.org',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Dedicated to bringing qualitative, modern English medium education to Ramnagar, Pali. Believes that every child has potential that can be unlocked with the right environment.'
  },
  {
    id: 'fac-2',
    name: 'Mrs. Sunita Sharma',
    designation: 'Principal',
    department: 'Administration',
    qualification: 'M.Sc., M.Ed.',
    experience: '12 Years',
    email: 'principal@lmgeacademy.org',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Passionate administrator focused on creating a fun, engaging, and holistic learning environment. Promotes interactive inquiry-based education.'
  },
  {
    id: 'fac-3',
    name: 'Mr. Ramesh Gautami',
    designation: 'Senior Science & Maths Educator',
    department: 'Middle',
    qualification: 'B.Sc. (Physics), B.Ed.',
    experience: '8 Years',
    email: 'ramesh.g@lmgeacademy.org',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Specializes in making complex mathematical equations and science experiments highly visual. Oversees our Smart Board digital learning lab.'
  },
  {
    id: 'fac-4',
    name: 'Miss Pooja Rajpurohit',
    designation: 'Primary English & Social Studies Lead',
    department: 'Primary',
    qualification: 'B.A. (English Hons.), B.Ed.',
    experience: '6 Years',
    email: 'pooja.r@lmgeacademy.org',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Uses interactive storytelling and creative vocabulary games to make learning English incredibly engaging and enjoyable for primary students.'
  },
  {
    id: 'fac-5',
    name: 'Mrs. Neha Chhangani',
    designation: 'Pre-Primary Coordinator & Activity Head',
    department: 'Specialist',
    qualification: 'N.T.T. (Nursery Teacher Training)',
    experience: '7 Years',
    email: 'neha.c@lmgeacademy.org',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Designs our sensory play, cognitive activity plans, and early motor skill games for Nursery, LKG, and UKG kids.'
  },
  {
    id: 'fac-6',
    name: 'Mr. Dinesh Choudhary',
    designation: 'Physical Education & Arts Instructor',
    department: 'Specialist',
    qualification: 'B.P.Ed.',
    experience: '5 Years',
    email: 'dinesh.c@lmgeacademy.org',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Encourages children to build fitness, agility, and teamwork through sports, yoga, traditional Indian outdoor games, and expressive fine arts.'
  }
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'prog-1',
    name: 'Foundation & Play Way (Nursery, LKG, UKG)',
    classes: 'Preschool Program',
    description: 'A cheerful introduction to academics where young children develop social, fine-motor, and fundamental cognitive abilities through music, creative play, and toys.',
    curriculum: [
      'Phonics & Alphabetic Recognition',
      'Basic Numeracy & Shape Identification',
      'Fine Arts, Crafts & Clay Modelling',
      'Sing-along Rhymes & Interactive Storytelling',
      'Sensory Coordination Exercises'
    ],
    features: [
      'Custom play area with premium safety flooring',
      '15:1 low student-to-teacher ratio for direct warmth',
      'Activity-based curriculum sheets with zero pressure',
      'Smart audio-visual visualizers for nursery rhymes'
    ],
    icon: 'Baby'
  },
  {
    id: 'prog-2',
    name: 'Primary Academy (Classes 1st to 5th)',
    classes: 'Primary Program',
    description: 'Focuses on building core literary, analytical, and scientific foundations. Strong emphasis on spoken English, reading habits, and logical arithmetic.',
    curriculum: [
      'English Literature & Active Grammar',
      'Mathematics (Arithmetic & Practical Geometry)',
      'Environmental Studies & Basic Science',
      'Hindi Language Reading & Writing',
      'Computer Literacy & Smart Class Introduction'
    ],
    features: [
      'Weekly Smart-board visual classes',
      'Creative handwriting workshops',
      'Annual Science & Craft Exhibition participation',
      'Active spoken English circles'
    ],
    icon: 'GraduationCap'
  },
  {
    id: 'prog-3',
    name: 'Middle School Academy (Classes 6th to 8th)',
    classes: 'Middle Program',
    description: 'Empowers pupils with critical inquiry, scientific reasoning, and structured project work, preparing them perfectly for higher secondary academic rigor.',
    curriculum: [
      'Advanced Mathematics (Algebra, Data, Geometry)',
      'Integrated Science (Physics, Chemistry, Biology labs)',
      'Social Sciences (History, Civics, Geography)',
      'Sanskrit or Regional Language option',
      'IT & Digital Skills (Scratch block programming, safe internet)'
    ],
    features: [
      'Practical lab experiment demonstrations',
      'Inter-house debate, quiz, and sports tournaments',
      'Leadership camps & group social projects',
      'Regular performance analytics and career counseling'
    ],
    icon: 'BookOpen'
  }
];

export const ALUMNI_DATA: AlumniStory[] = [
  {
    id: 'alum-1',
    name: 'Aniket Vyas',
    batch: 'Class of 2021',
    currentRole: 'B.Tech Computer Science Student',
    companyOrCollege: 'Rajasthan Technical University',
    story: 'Lord Maharshi Gautam Academy gave me the foundational analytical tools. The smart learning board sessions triggered my initial interest in computers and software. I still remember the support of Ashok Sir and our science teachers who made coding concepts simple through visual flowcharts!',
    quote: 'The roots of my academic and technological journey began on the desks of LMG Ramnagar Pali.',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'alum-2',
    name: 'Divya Choudhary',
    batch: 'Class of 2019',
    currentRole: 'Chartered Accountant (CA) Intern',
    companyOrCollege: 'ICAI, Jaipur',
    story: 'The extreme attention to mathematics and daily puzzle solving at LMG Academy helped me ace the foundational quantitative tests for professional careers. The school taught us that learning can be incredibly fun yet rigorous.',
    quote: 'The self-discipline, focus, and competitive spirit I have today are results of the sports meets and quizzes at LMG.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'alum-3',
    name: 'Siddharth Dave',
    batch: 'Class of 2023',
    currentRole: 'Senior Secondary Merit Holder',
    companyOrCollege: 'Top Boarding Academy, Ajmer',
    story: 'Transitioning to a highly competitive state-level high school was seamless because the curriculum at LMG Ramnagar was robust and aligned with modern CBSE/State structures. The interactive computer labs and smart classes prepared us to handle high-tech tools effortlessly.',
    quote: 'LMG didn\'t just teach us facts, they taught us how to explore, question, and learn for ourselves.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const NOTICES_DATA: Notice[] = [
  {
    id: 'note-1',
    title: 'Admissions Open for Session 2026-27 (Nursery to 8th)',
    date: '2026-07-15',
    category: 'Admission',
    content: 'Enrollments are currently open for the academic year 2026-2027. We offer smart digital boards in classes, a safe playground environment, creative activity-based curriculum, and low student-teacher ratio. Limited seats are available to preserve personalized attention. Visit our admissions center or register online!',
    sender: 'Director Office'
  },
  {
    id: 'note-2',
    title: 'Deployment of Brand New Smart Learning Visualizers',
    date: '2026-07-10',
    category: 'Academic',
    content: 'We are thrilled to announce that all middle and primary school classrooms are now fitted with modern multimedia projectors and interactive smart visualizers. This upgrade enhances mathematical geometry lessons, science experiment demonstrations, and phonetic language modules.',
    sender: 'Academic Committee'
  },
  {
    id: 'note-3',
    title: 'Monsoon Intra-Academy Sports Meet Schedule',
    date: '2026-07-18',
    category: 'Activity',
    content: 'Our annual Monsoon Sports & Creative Meet will commence from August 5th, 2026. Activities include sprint tracks, traditional relay runs, chess championships, yoga pose challenges, and patriotic group singing. Parent attendance is highly encouraged on the final day!',
    sender: 'Sports Coordinator'
  },
  {
    id: 'note-4',
    title: 'Distribution of New 2026-27 School Uniforms & Badges',
    date: '2026-07-05',
    category: 'Urgent',
    content: 'Parents who have completed the admission process are requested to collect their kids\' tailored uniforms, identification badges, and syllabus booklets from the school store between 9:00 AM and 1:00 PM on weekdays.',
    sender: 'Administration Office'
  }
];

export const FEE_STRUCTURE = [
  { class: 'Nursery / LKG / UKG', registration: 500, tuitionAnnual: 12000, smartLabFee: 1500, activities: 1000 },
  { class: 'Classes 1st to 3rd', registration: 500, tuitionAnnual: 15000, smartLabFee: 2000, activities: 1500 },
  { class: 'Classes 4th to 5th', registration: 500, tuitionAnnual: 18000, smartLabFee: 2000, activities: 1500 },
  { class: 'Classes 6th to 8th', registration: 500, tuitionAnnual: 22000, smartLabFee: 2500, activities: 2000 }
];

// Mock Portal data for interactive showcase
export const MOCK_PORTAL_STUDENT = {
  id: 'S-2026-042',
  name: 'Aarav Sharma',
  className: 'Class 7th',
  rollNo: '14',
  house: 'Gautam House (Yellow)',
  attendancePercentage: 92.5,
  attendanceRecords: [
    { date: '2026-07-01', status: 'Present' },
    { date: '2026-07-02', status: 'Present' },
    { date: '2026-07-03', status: 'Present' },
    { date: '2026-07-04', status: 'Present' },
    { date: '2026-07-06', status: 'Absent', remarks: 'Fever (Informed via parent Portal)' },
    { date: '2026-07-07', status: 'Present' },
    { date: '2026-07-08', status: 'Late', remarks: 'Late school bus arrival' },
    { date: '2026-07-09', status: 'Present' },
    { date: '2026-07-10', status: 'Present' },
    { date: '2026-07-13', status: 'Present' },
    { date: '2026-07-14', status: 'Present' },
    { date: '2026-07-15', status: 'Present' },
    { date: '2026-07-16', status: 'Present' },
    { date: '2026-07-17', status: 'Present' },
    { date: '2026-07-20', status: 'Present' }
  ],
  assignments: [
    {
      id: 'asgn-1',
      title: 'Solar System Visual Model',
      subject: 'Science',
      dueDate: '2026-07-25',
      status: 'Pending',
      description: 'Draw or build a 3D model of the solar system with labels of distance and composition of each planet. Take a photo and upload it.'
    },
    {
      id: 'asgn-2',
      title: 'Algebraic Equations Exercise 4.2',
      subject: 'Mathematics',
      dueDate: '2026-07-19',
      status: 'Submitted',
      description: 'Solve equations 1 to 15 in Exercise 4.2. Show step-by-step logic in your notebook.'
    },
    {
      id: 'asgn-3',
      title: 'Active and Passive Voice Paragraph',
      subject: 'English',
      dueDate: '2026-07-12',
      status: 'Graded',
      grade: 'A+',
      feedback: 'Excellent grasp of passive voice transitions. Watch your tenses on question #3.',
      description: 'Rewrite the given story paragraph converting all active sentences to formal passive constructs.'
    }
  ],
  reportCard: [
    { subject: 'English', term1Score: 88, term2Score: 91, maxScore: 100, grade: 'A', remarks: 'Excellent communication and essay writing.' },
    { subject: 'Mathematics', term1Score: 94, term2Score: 97, maxScore: 100, grade: 'A+', remarks: 'Outstanding logical speed and geometry skills.' },
    { subject: 'Science', term1Score: 89, term2Score: 92, maxScore: 100, grade: 'A', remarks: 'Enthusiastic participant in experiments.' },
    { subject: 'Social Studies', term1Score: 81, term2Score: 85, maxScore: 100, grade: 'B+', remarks: 'Great analytical memory. Can improve maps.' },
    { subject: 'Hindi Language', term1Score: 85, term2Score: 86, maxScore: 100, grade: 'B+', remarks: 'Good spelling accuracy. Creative writing is good.' },
    { subject: 'Computer Smart Lab', term1Score: 98, term2Score: 99, maxScore: 100, grade: 'A+', remarks: 'Brilliant logical programming and computer usage.' }
  ],
  fees: [
    { id: 'inv-1', title: 'Term 1 Tuition Fee', amount: 5500, dueDate: '2026-07-15', status: 'Paid', paymentDate: '2026-07-12' },
    { id: 'inv-2', title: 'Smart Board Digital Fee', amount: 1000, dueDate: '2026-07-15', status: 'Paid', paymentDate: '2026-07-12' },
    { id: 'inv-3', title: 'Annual Activity & Sports Fund', amount: 1500, dueDate: '2026-08-30', status: 'Unpaid' }
  ]
};

export const MOCK_TEACHER_PORTAL = {
  name: 'Mrs. Sunita Sen',
  department: 'Middle School',
  classesAssigned: ['Class 6th', 'Class 7th', 'Class 8th'],
  subjects: ['English', 'Environmental Science'],
  studentsList: [
    { rollNo: '1', name: 'Aditya Raj', attendance: 'Present', grade: 'B' },
    { rollNo: '2', name: 'Bhumika Vyas', attendance: 'Present', grade: 'A' },
    { rollNo: '3', name: 'Chirag Soni', attendance: 'Absent', grade: 'A+' },
    { rollNo: '4', name: 'Deepak Gehlot', attendance: 'Present', grade: 'C' },
    { rollNo: '14', name: 'Aarav Sharma', attendance: 'Present', grade: 'A' }
  ],
  pendingGradings: [
    { student: 'Aarav Sharma', assignment: 'Algebraic Equations Exercise 4.2', date: '2026-07-19' },
    { student: 'Bhumika Vyas', assignment: 'Active and Passive Voice Paragraph', date: '2026-07-12' }
  ]
};
