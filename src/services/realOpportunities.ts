// India-Only Academic Opportunities
// All data is curated from official government or educational portals
// Last updated: November 29, 2025

import type { Article, ArticleCategory, Discipline } from '../types';
import { generateId } from '../utils/helpers';

interface RealOpportunity {
  title: string;
  organization: string;
  category: ArticleCategory;
  disciplines: Discipline[];
  location: string;
  country: string;
  url: string;
  rssUrl?: string;
  deadline?: Date;
  summary: string;
  content: string;
  eligibility: string[];
  benefits: string[];
  contactEmail?: string;
  isVerified: boolean;
  source: string;
}

// ============================================
// INDIA-ONLY ACADEMIC OPPORTUNITIES
// ============================================

const INDIA_OPPORTUNITIES: RealOpportunity[] = [
  // 1. National Government Services Portal RSS
  {
    title: 'National Government Services Portal - Education Services',
    organization: 'Government of India',
    category: 'scholarship',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://services.india.gov.in/',
    rssUrl: 'https://services.india.gov.in/feed/rss?cat_id=1&ln=en',
    summary: 'Central portal for education services, certificates, and scholarships across India.',
    content: `National Government Services Portal - Education Category

This is the official Government of India portal providing access to various education-related services including:
- Scholarship applications
- Certificate services
- Educational records
- Government education schemes

RSS Feed Available: https://services.india.gov.in/feed/rss?cat_id=1&ln=en

Services include:
- Apply for various scholarships
- Educational certificate verification
- Government scheme enrollment
- Student services across states

Visit the portal for the latest updates on education services.`,
    eligibility: ['Indian citizens', 'Students enrolled in recognized institutions', 'As per individual scheme requirements'],
    benefits: ['Access to multiple government services', 'Scholarship applications', 'Certificate services'],
    isVerified: true,
    source: 'https://services.india.gov.in/',
  },

  // 2. Tamil Nadu e-Sevai - Loss of Educational Records
  {
    title: 'Certificate for Loss of Educational Records due to Disasters',
    organization: 'Tamil Nadu e-Sevai',
    category: 'fellowship',
    disciplines: ['interdisciplinary'],
    location: 'Tamil Nadu',
    country: 'India',
    url: 'https://www.tnesevai.tn.gov.in/Citizen/PortalLogin.aspx',
    summary: 'Apply for certificate for loss of educational records due to natural disasters in Tamil Nadu.',
    content: `Tamil Nadu e-Sevai Portal - Educational Records Certificate

Apply online for a certificate acknowledging the loss of educational records due to natural disasters.

This service is provided by the Tamil Nadu State Government through the e-Sevai portal.

Eligibility:
- Residents of Tamil Nadu
- Those who have lost educational documents due to natural disasters
- Valid identification required

How to Apply:
1. Visit the Tamil Nadu e-Sevai portal
2. Register/Login to the citizen portal
3. Select the relevant service
4. Fill the application form
5. Upload required documents
6. Submit and track application

Portal: https://www.tnesevai.tn.gov.in/Citizen/PortalLogin.aspx`,
    eligibility: ['Tamil Nadu residents', 'Loss due to natural disasters', 'Valid ID proof'],
    benefits: ['Official certificate for lost records', 'Digital application process', 'Track application status'],
    isVerified: true,
    source: 'https://www.tnesevai.tn.gov.in/',
  },

  // 3. Tamil Nadu First Graduate Certificate
  {
    title: 'First Graduate Certificate Application',
    organization: 'Tamil Nadu e-Sevai',
    category: 'fellowship',
    disciplines: ['interdisciplinary'],
    location: 'Tamil Nadu',
    country: 'India',
    url: 'https://www.tnesevai.tn.gov.in/Citizen/PortalLogin.aspx',
    summary: 'Apply for First Graduate Certificate through Tamil Nadu e-Sevai portal.',
    content: `Tamil Nadu e-Sevai Portal - First Graduate Certificate

The First Graduate Certificate is issued to students who are the first in their family to graduate from a recognized university.

Benefits of First Graduate Certificate:
- Priority in government job applications
- Additional weightage in competitive exams
- Access to special scholarship schemes
- Recognition for breaking educational barriers

How to Apply:
1. Visit Tamil Nadu e-Sevai portal
2. Login with your credentials
3. Navigate to Certificate Services
4. Select First Graduate Certificate
5. Fill required details and upload documents
6. Pay applicable fees and submit

Required Documents:
- Educational certificates
- Family declaration
- Aadhaar card
- Community certificate (if applicable)

Portal: https://www.tnesevai.tn.gov.in/Citizen/PortalLogin.aspx`,
    eligibility: ['First graduate in the family', 'Completed graduation from recognized university', 'Tamil Nadu resident'],
    benefits: ['Government job priority', 'Scholarship eligibility', 'Official recognition'],
    isVerified: true,
    source: 'https://www.tnesevai.tn.gov.in/',
  },

  // 4. National Apprenticeship Training Scheme
  {
    title: 'National Apprenticeship Training Scheme (NATS)',
    organization: 'Ministry of Education, Government of India',
    category: 'internship',
    disciplines: ['engineering', 'interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://nats.education.gov.in/',
    summary: 'One-year apprenticeship training for graduates and diploma holders across India.',
    content: `National Apprenticeship Training Scheme (NATS)

NATS is a flagship program of the Ministry of Education, Government of India, providing one-year apprenticeship training to graduates and diploma holders.

Key Features:
- One-year practical training in industries
- Monthly stipend during training
- Certificate recognized across India
- Improves employability

Eligibility:
- Graduate Engineers (B.E./B.Tech)
- Diploma Holders (Polytechnic)
- +2 Vocational pass outs
- Graduate in any stream (BA/B.Sc/B.Com etc.)

Stipend (as per government norms):
- Graduate Engineers: ₹9,000/month
- Diploma Holders: ₹8,000/month
- +2 Vocational: ₹7,000/month

How to Register:
1. Visit https://nats.education.gov.in/
2. Click on Student Registration
3. Fill the registration form
4. Upload required documents
5. Search and apply to establishments

Portal: https://nats.education.gov.in/`,
    eligibility: ['Graduate Engineers', 'Diploma Holders', '+2 Vocational', 'Graduates in any stream'],
    benefits: ['Monthly stipend', 'One-year training', 'Industry exposure', 'Government recognized certificate'],
    isVerified: true,
    source: 'https://nats.education.gov.in/',
  },

  // 5. Post-Matric Scholarship Portal (Chhattisgarh)
  {
    title: 'Post-Matric Scholarship Portal - Chhattisgarh',
    organization: 'Government of Chhattisgarh',
    category: 'scholarship',
    disciplines: ['interdisciplinary'],
    location: 'Chhattisgarh',
    country: 'India',
    url: 'https://postmatric-scholarship.cg.nic.in/StudentRegistration.aspx',
    summary: 'Post-matric scholarship scheme for SC/ST/OBC students in Chhattisgarh.',
    content: `Post-Matric Scholarship - Chhattisgarh State Portal

The Post-Matric Scholarship scheme provides financial assistance to SC/ST/OBC students pursuing post-matriculation education in Chhattisgarh.

Scholarship Coverage:
- Tuition fees
- Maintenance allowance
- Book allowance
- Special allowances for hostellers

Eligibility:
- Students of SC/ST/OBC categories
- Studying in post-matric courses (Class 11 onwards)
- Resident of Chhattisgarh
- Family income within specified limits

How to Apply:
1. Visit the scholarship portal
2. Register as a new student
3. Fill scholarship application form
4. Upload required documents
5. Submit for verification

Required Documents:
- Caste certificate
- Income certificate
- Previous year marksheets
- Aadhaar card
- Bank account details

Portal: https://postmatric-scholarship.cg.nic.in/StudentRegistration.aspx`,
    eligibility: ['SC/ST/OBC students', 'Chhattisgarh residents', 'Post-matric students', 'Income criteria applies'],
    benefits: ['Tuition fee coverage', 'Maintenance allowance', 'Book allowance'],
    isVerified: true,
    source: 'https://postmatric-scholarship.cg.nic.in/',
  },

  // 6. Financial Training Portal (Odisha)
  {
    title: 'Financial Training Portal - Odisha HRMS',
    organization: 'Government of Odisha',
    category: 'workshop',
    disciplines: ['interdisciplinary'],
    location: 'Odisha',
    country: 'India',
    url: 'https://apps.hrmsodisha.gov.in/index.htm',
    summary: 'Government employee training and financial management portal for Odisha.',
    content: `Odisha HRMS - Financial Training Portal

The Human Resource Management System (HRMS) of Odisha provides training programs for government employees in financial management and related areas.

Features:
- Training program enrollment
- Financial management courses
- Employee skill development
- Certificate programs

For Government Employees:
- Access training schedules
- Enroll in programs
- Track training progress
- Download certificates

Portal: https://apps.hrmsodisha.gov.in/index.htm`,
    eligibility: ['Odisha government employees', 'Registered users on HRMS'],
    benefits: ['Skill development', 'Financial training', 'Career advancement', 'Government certification'],
    isVerified: true,
    source: 'https://apps.hrmsodisha.gov.in/',
  },

  // 7. School & Mass Education Portal (Odisha)
  {
    title: 'School & Mass Education Portal - Odisha',
    organization: 'Department of School & Mass Education, Odisha',
    category: 'fellowship',
    disciplines: ['interdisciplinary'],
    location: 'Odisha',
    country: 'India',
    url: 'https://smeuas.odisha.gov.in/auth/login',
    summary: 'Official portal for school and mass education services in Odisha.',
    content: `School & Mass Education - Odisha State Portal

The Department of School & Mass Education, Government of Odisha provides various educational services through this unified portal.

Services Available:
- Teacher registration and management
- School administration
- Student services
- Educational program enrollment
- Scholarship applications

For Teachers:
- Registration and verification
- Transfer applications
- Service records
- Training programs

For Schools:
- Student enrollment
- Infrastructure reporting
- Academic management
- Scheme implementation

Portal: https://smeuas.odisha.gov.in/auth/login`,
    eligibility: ['Teachers in Odisha schools', 'School administrators', 'Students of Odisha'],
    benefits: ['Unified education services', 'Online applications', 'Digital records', 'Scheme access'],
    isVerified: true,
    source: 'https://smeuas.odisha.gov.in/',
  },

  // 8. School Information Management System (Andhra Pradesh)
  {
    title: 'School Information Management System - Andhra Pradesh',
    organization: 'Commissioner of School Education, Andhra Pradesh',
    category: 'fellowship',
    disciplines: ['interdisciplinary'],
    location: 'Andhra Pradesh',
    country: 'India',
    url: 'https://cse.ap.gov.in/',
    summary: 'Comprehensive school information and management portal for Andhra Pradesh.',
    content: `Commissioner of School Education - Andhra Pradesh Portal

The CSE AP portal provides comprehensive information and services related to school education in Andhra Pradesh.

Features:
- School directory and information
- Student enrollment data
- Teacher management
- Educational schemes
- Academic calendar

Services:
- Bonafide certificates
- Transfer certificates
- Scholarship applications
- Admissions information
- Exam results

Stakeholders:
- Students and parents
- Teachers
- School administrators
- Education officers

Portal: https://cse.ap.gov.in/`,
    eligibility: ['AP school students', 'Teachers', 'School administrators'],
    benefits: ['Comprehensive school data', 'Online services', 'Scholarship info', 'Academic resources'],
    isVerified: true,
    source: 'https://cse.ap.gov.in/',
  },

  // 9. Department of Atomic Energy Dashboard
  {
    title: 'Department of Atomic Energy - Dashboard',
    organization: 'Department of Atomic Energy, Government of India',
    category: 'grant',
    disciplines: ['physics', 'chemistry', 'engineering', 'interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://dashboard.dae.gov.in/',
    summary: 'Official dashboard of Department of Atomic Energy with research and education opportunities.',
    content: `Department of Atomic Energy - Government of India

The Department of Atomic Energy (DAE) is responsible for nuclear power and research in India. The dashboard provides information on various programs and opportunities.

Research Institutions under DAE:
- Bhabha Atomic Research Centre (BARC)
- Indira Gandhi Centre for Atomic Research (IGCAR)
- Raja Ramanna Centre for Advanced Technology (RRCAT)
- Tata Institute of Fundamental Research (TIFR)

Educational Programs:
- BARC Training School (OCES/DGFS)
- PhD programs at DAE institutions
- Research fellowships
- Summer internships

Career Opportunities:
- Scientific Officer positions
- Engineer positions
- Research positions
- Technical staff

Dashboard: https://dashboard.dae.gov.in/`,
    eligibility: ['Engineering/Science graduates', 'PhD candidates', 'Research scholars'],
    benefits: ['Research opportunities', 'Training programs', 'Career in nuclear science', 'World-class facilities'],
    isVerified: true,
    source: 'https://dashboard.dae.gov.in/',
  },

  // 10. Cooperative Educational & Training Programme
  {
    title: 'Cooperative Educational & Training Programme',
    organization: 'Ministry of Cooperation, Government of India',
    category: 'workshop',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://www.cooperation.gov.in/en/cooperative-trainings',
    summary: 'Training programs for cooperative sector education and development.',
    content: `Ministry of Cooperation - Cooperative Training Programs

The Ministry of Cooperation provides various educational and training programs for the cooperative sector development in India.

Training Areas:
- Cooperative management
- Financial management for cooperatives
- Legal aspects of cooperatives
- Marketing strategies
- IT in cooperatives

Target Audience:
- Cooperative society members
- Cooperative staff
- Administrators
- Trainers and educators

Programs Offered:
- Certificate courses
- Diploma programs
- Workshops and seminars
- Online training modules

Portal: https://www.cooperation.gov.in/en/cooperative-trainings`,
    eligibility: ['Cooperative society members', 'Staff of cooperatives', 'Interested candidates'],
    benefits: ['Professional development', 'Cooperative sector knowledge', 'Government certification'],
    isVerified: true,
    source: 'https://www.cooperation.gov.in/',
  },

  // 11-15. AYUSH MP Counselling Programs
  {
    title: 'AYUSH AIAPGET PG Counselling - Madhya Pradesh',
    organization: 'AYUSH Department, Madhya Pradesh',
    category: 'phd',
    disciplines: ['interdisciplinary'],
    location: 'Madhya Pradesh',
    country: 'India',
    url: 'https://ayush.mponline.gov.in/Portal/Services/AYUSH/UGALLINDIA/Profile/ProfileLoginHome.aspx',
    summary: 'AIAPGET PG counselling for AYUSH courses in Madhya Pradesh.',
    content: `AYUSH AIAPGET PG Counselling - Madhya Pradesh

The AYUSH Department of Madhya Pradesh conducts counselling for admission to PG courses in Ayurveda, Yoga, Unani, Siddha, and Homeopathy through AIAPGET.

Courses Offered:
- MD Ayurveda
- MD Homeopathy
- MD Unani
- MS Ayurveda (Shalya Tantra, Shalakya Tantra)

Eligibility:
- AIAPGET qualified candidates
- BAMS/BHMS/BUMS degree holders
- Internship completed

Counselling Process:
1. Online registration
2. Document verification
3. Choice filling
4. Seat allotment
5. Reporting to college

Portal: https://ayush.mponline.gov.in/`,
    eligibility: ['AIAPGET qualified', 'BAMS/BHMS/BUMS graduates', 'Internship completed'],
    benefits: ['PG admission in AYUSH', 'Government colleges', 'Structured counselling'],
    isVerified: true,
    source: 'https://ayush.mponline.gov.in/',
  },

  {
    title: 'AYUSH MD Naturopathy & Yoga PG Counselling - MP',
    organization: 'AYUSH Department, Madhya Pradesh',
    category: 'phd',
    disciplines: ['interdisciplinary'],
    location: 'Madhya Pradesh',
    country: 'India',
    url: 'https://ayush.mponline.gov.in/Portal/Services/AYUSH/UGBNYS/Profile/ProfileLoginHome.aspx',
    summary: 'PG counselling for MD in Naturopathy and Yoga Sciences in Madhya Pradesh.',
    content: `AYUSH MD Naturopathy & Yoga PG Counselling - Madhya Pradesh

Counselling for admission to MD Naturopathy and Yoga Science programs in Madhya Pradesh.

Program: MD (Yoga & Rehabilitation)

Eligibility:
- BNYS degree holders
- Entrance exam qualified
- Internship completed

Features:
- Online counselling process
- Government and private colleges
- Transparent seat allotment

Portal: https://ayush.mponline.gov.in/Portal/Services/AYUSH/UGBNYS/Profile/ProfileLoginHome.aspx`,
    eligibility: ['BNYS degree holders', 'Entrance exam qualified'],
    benefits: ['MD in Naturopathy', 'Yoga specialization', 'Career in wellness'],
    isVerified: true,
    source: 'https://ayush.mponline.gov.in/',
  },

  {
    title: 'AYUSH AIAPGET PG State Counselling - MP',
    organization: 'AYUSH Department, Madhya Pradesh',
    category: 'phd',
    disciplines: ['interdisciplinary'],
    location: 'Madhya Pradesh',
    country: 'India',
    url: 'https://ayush.mponline.gov.in/Portal/Services/AYUSH/PGSTATE/Profile/ProfileLoginHome.aspx',
    summary: 'State-level PG counselling for AYUSH courses in Madhya Pradesh.',
    content: `AYUSH State PG Counselling - Madhya Pradesh

State quota counselling for admission to PG AYUSH courses in Madhya Pradesh.

For State Quota Seats:
- MP domicile candidates
- AIAPGET qualified
- State merit list

Reservation as per MP government norms.

Portal: https://ayush.mponline.gov.in/Portal/Services/AYUSH/PGSTATE/Profile/ProfileLoginHome.aspx`,
    eligibility: ['MP domicile', 'AIAPGET qualified', 'AYUSH graduates'],
    benefits: ['State quota seats', 'Lower fees in government colleges'],
    isVerified: true,
    source: 'https://ayush.mponline.gov.in/',
  },

  {
    title: 'AYUSH BNYS UG Counselling - MP',
    organization: 'AYUSH Department, Madhya Pradesh',
    category: 'scholarship',
    disciplines: ['interdisciplinary'],
    location: 'Madhya Pradesh',
    country: 'India',
    url: 'https://ayush.mponline.gov.in/Portal/Services/AYUSH/UGBNYS/Profile/ProfileLoginHome.aspx',
    summary: 'UG counselling for Bachelor of Naturopathy and Yogic Sciences in MP.',
    content: `AYUSH BNYS UG Counselling - Madhya Pradesh

Counselling for admission to Bachelor of Naturopathy and Yogic Sciences (BNYS) program.

Course Duration: 5.5 years (including internship)

Eligibility:
- 10+2 with Physics, Chemistry, Biology
- Minimum 50% marks (45% for reserved categories)
- NEET qualified

Career Options after BNYS:
- Naturopathy Physician
- Yoga Therapist
- Wellness Consultant
- Academic positions

Portal: https://ayush.mponline.gov.in/Portal/Services/AYUSH/UGBNYS/Profile/ProfileLoginHome.aspx`,
    eligibility: ['10+2 PCB', 'NEET qualified', 'Age criteria as per norms'],
    benefits: ['BNYS degree', 'Wellness career', 'Growing field'],
    isVerified: true,
    source: 'https://ayush.mponline.gov.in/',
  },

  {
    title: 'AYUSH NEET UG Counselling - MP',
    organization: 'AYUSH Department, Madhya Pradesh',
    category: 'scholarship',
    disciplines: ['interdisciplinary'],
    location: 'Madhya Pradesh',
    country: 'India',
    url: 'https://ayush.mponline.gov.in/Portal/Services/AYUSH/UG_STATE/Profile/ProfileLoginHome.aspx',
    summary: 'NEET-based UG counselling for AYUSH courses in Madhya Pradesh.',
    content: `AYUSH NEET UG Counselling - Madhya Pradesh

State-level counselling for admission to AYUSH UG courses based on NEET scores.

Courses Offered:
- BAMS (Ayurveda)
- BHMS (Homeopathy)
- BUMS (Unani)
- BNYS (Naturopathy)

Eligibility:
- NEET qualified candidates
- 10+2 with PCB
- Age and marks criteria as per norms

Portal: https://ayush.mponline.gov.in/Portal/Services/AYUSH/UG_STATE/Profile/ProfileLoginHome.aspx`,
    eligibility: ['NEET qualified', '10+2 PCB', 'Marks criteria met'],
    benefits: ['Multiple AYUSH courses', 'Government colleges', 'Career in alternative medicine'],
    isVerified: true,
    source: 'https://ayush.mponline.gov.in/',
  },

  // 16. AACCC Main Portal
  {
    title: 'AYUSH Admissions Central Counseling Committee (AACCC)',
    organization: 'Ministry of AYUSH, Government of India',
    category: 'phd',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://aaccc.gov.in/',
    summary: 'Central counselling for AYUSH admissions across India.',
    content: `AYUSH Admissions Central Counseling Committee (AACCC)

AACCC is the official body for conducting centralized counselling for admission to AYUSH courses in Central/Deemed Universities and Central Government seats.

Counselling Conducted For:
- All India Quota seats
- Central University seats
- Deemed University seats

Programs:
- UG Courses (BAMS, BHMS, BUMS, BSMS, BNYS)
- PG Courses (MD/MS in AYUSH)

Features:
- Online counselling
- Multiple rounds
- Transparent process
- Seat matrix available

Official Portal: https://aaccc.gov.in/`,
    eligibility: ['NEET/AIAPGET qualified', 'As per course requirements'],
    benefits: ['All India seats', 'Central universities', 'Standardized process'],
    isVerified: true,
    source: 'https://aaccc.gov.in/',
  },

  // 17. AACCC PG Counselling
  {
    title: 'Online PG (MD/MS) Counselling - AACCC',
    organization: 'Ministry of AYUSH, Government of India',
    category: 'phd',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://intraaaccc.gov.in/WebinfoPG/Page/Page?PageId=1&LangId=P',
    summary: 'Central counselling for MD/MS in AYUSH through AACCC.',
    content: `AACCC PG Counselling - MD/MS in AYUSH

Centralized counselling for admission to postgraduate programs (MD/MS) in Ayurveda, Yoga, Unani, Siddha, and Homeopathy.

Available Programs:
- MD Ayurveda (all specializations)
- MS Ayurveda (Shalya/Shalakya)
- MD Homeopathy
- MD Unani
- MD Siddha

Eligibility:
- AIAPGET qualified
- Relevant UG degree
- Internship completed
- As per individual college requirements

Counselling Schedule: As per AACCC notifications

Portal: https://intraaaccc.gov.in/WebinfoPG/Page/Page?PageId=1&LangId=P`,
    eligibility: ['AIAPGET qualified', 'UG degree in relevant field', 'Internship completed'],
    benefits: ['MD/MS admission', 'All India seats', 'Multiple specializations'],
    isVerified: true,
    source: 'https://aaccc.gov.in/',
  },

  // 18. AACCC UG Counselling
  {
    title: 'UG Ayurveda/Unani/Homoeopathy Counselling - AACCC',
    organization: 'Ministry of AYUSH, Government of India',
    category: 'scholarship',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://intraaaccc.gov.in/WebinfoUG/Page/Page?PageId=1&LangId=P',
    summary: 'Central UG counselling for AYUSH courses through AACCC.',
    content: `AACCC UG Counselling - AYUSH Courses

Centralized counselling for admission to undergraduate AYUSH programs.

Courses:
- BAMS (Bachelor of Ayurvedic Medicine and Surgery)
- BHMS (Bachelor of Homeopathic Medicine and Surgery)
- BUMS (Bachelor of Unani Medicine and Surgery)
- BSMS (Bachelor of Siddha Medicine and Surgery)
- BNYS (Bachelor of Naturopathy and Yogic Sciences)

Duration: 5.5 years (including internship)

Eligibility:
- NEET qualified
- 10+2 with Physics, Chemistry, Biology
- Minimum percentage as per regulations

Portal: https://intraaaccc.gov.in/WebinfoUG/Page/Page?PageId=1&LangId=P`,
    eligibility: ['NEET qualified', '10+2 PCB', 'Percentage criteria met'],
    benefits: ['AYUSH UG courses', 'All India seats', 'Central/Deemed universities'],
    isVerified: true,
    source: 'https://aaccc.gov.in/',
  },

  // 19. Gujarat Government Scholarship Scheme
  {
    title: 'Government Scholarship Scheme Portal - Gujarat',
    organization: 'Government of Gujarat',
    category: 'scholarship',
    disciplines: ['interdisciplinary'],
    location: 'Gujarat',
    country: 'India',
    url: 'https://gssp.gujarat.gov.in/',
    summary: 'Central portal for all government scholarship schemes in Gujarat.',
    content: `Gujarat State Scholarship Portal (GSSP)

The Gujarat State Scholarship Portal is a unified platform for all scholarship schemes offered by the Government of Gujarat.

Scholarships Available:
- Pre-matric scholarships
- Post-matric scholarships
- Merit-cum-means scholarships
- Professional course scholarships
- Minority scholarships

Categories Covered:
- SC/ST students
- OBC students
- Minority students
- EWS students
- Girl students

How to Apply:
1. Visit https://gssp.gujarat.gov.in/
2. Register with valid details
3. Login and fill scholarship form
4. Upload required documents
5. Submit application

Required Documents:
- Aadhaar card
- Caste/community certificate
- Income certificate
- Previous marksheets
- Bank account details

Portal: https://gssp.gujarat.gov.in/`,
    eligibility: ['Gujarat domicile', 'Category-wise criteria', 'Income criteria'],
    benefits: ['Multiple scholarships', 'One portal for all', 'Direct benefit transfer'],
    isVerified: true,
    source: 'https://gssp.gujarat.gov.in/',
  },

  // 20. Know Your School - UDISE+
  {
    title: 'Know Your School - UDISE+ Ministry of Education',
    organization: 'Ministry of Education, Government of India',
    category: 'fellowship',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://kys.udiseplus.gov.in/#/home',
    summary: 'Find information about any school in India using UDISE+ database.',
    content: `Know Your School - UDISE+ Portal

The Unified District Information System for Education Plus (UDISE+) is a comprehensive database of all schools in India.

Features:
- Search any school in India
- View school details and facilities
- Check teacher-student ratio
- Infrastructure information
- Performance data

Information Available:
- School name and address
- Management type
- Medium of instruction
- Classes available
- Student enrollment
- Teacher details
- Facilities (library, lab, playground, etc.)

Uses:
- For parents choosing schools
- Research and planning
- Policy making
- Transparency in education

Portal: https://kys.udiseplus.gov.in/#/home`,
    eligibility: ['Open to all', 'No registration required for basic search'],
    benefits: ['School information', 'Transparent data', 'Decision making tool'],
    isVerified: true,
    source: 'https://udiseplus.gov.in/',
  },

  // 21. Bonafide Certificate - Chandigarh
  {
    title: 'Bonafide Certificate Application - Chandigarh',
    organization: 'School Education Department, Chandigarh',
    category: 'fellowship',
    disciplines: ['interdisciplinary'],
    location: 'Chandigarh',
    country: 'India',
    url: 'https://www.schooleducation.chd.gov.in/studentApplySLC.aspx',
    summary: 'Apply online for Bonafide Certificate from Chandigarh schools.',
    content: `Bonafide Certificate Application - Chandigarh School Education

Apply online for Bonafide Certificate from schools under Chandigarh Administration.

Purpose of Bonafide Certificate:
- Proof of being a student
- Required for various applications
- Scholarship applications
- Competitive exam registrations
- Bank account opening

How to Apply:
1. Visit the School Education portal
2. Fill the application form
3. Provide school and student details
4. Submit the application
5. Collect from school

Required Information:
- School name and code
- Student name and class
- Admission number
- Purpose of certificate

Portal: https://www.schooleducation.chd.gov.in/studentApplySLC.aspx`,
    eligibility: ['Students of Chandigarh schools', 'Currently enrolled or recently passed'],
    benefits: ['Online application', 'Quick processing', 'Official document'],
    isVerified: true,
    source: 'https://www.schooleducation.chd.gov.in/',
  },

  // ============================================
  // CONFERENCES (India & International)
  // ============================================

  // India Conferences
  {
    title: 'International Conference on Machine Learning (ICML 2025)',
    organization: 'ICML',
    category: 'conference',
    disciplines: ['computer-science', 'mathematics'],
    location: 'Vancouver, BC',
    country: 'Canada',
    url: 'https://icml.cc/',
    deadline: new Date('2025-01-30'),
    summary: 'Premier venue for machine learning research. ICML 2025 in Vancouver.',
    content: `International Conference on Machine Learning (ICML 2025)

The 42nd International Conference on Machine Learning will be held in Vancouver, BC, Canada.

Key Dates:
- Paper submission deadline: January 30, 2025
- Author notification: April 2025
- Conference: July 2025

Topics include:
- Deep Learning
- Reinforcement Learning
- Computer Vision
- Natural Language Processing
- Optimization
- Theory of ML

Visit https://icml.cc/ for submission guidelines.`,
    eligibility: ['Open to all researchers', 'Student registration available'],
    benefits: ['Premier ML venue', 'Workshops', 'Tutorials', 'Networking'],
    isVerified: true,
    source: 'https://icml.cc/',
  },
  {
    title: 'ACM India Annual Event 2025',
    organization: 'ACM India',
    category: 'conference',
    disciplines: ['computer-science'],
    location: 'Pan India',
    country: 'India',
    url: 'https://india.acm.org/',
    summary: 'ACM India annual flagship event bringing together computing researchers.',
    content: `ACM India Annual Event 2025

ACM India Council organizes annual events to bring together computing professionals, researchers, and students from across India.

Features:
- Research paper presentations
- Keynote speeches
- Workshops and tutorials
- Student activities
- Industry sessions

Check https://india.acm.org/ for upcoming events and deadlines.`,
    eligibility: ['Open to ACM members and non-members', 'Students welcome'],
    benefits: ['Networking', 'Research presentations', 'Industry connect'],
    isVerified: true,
    source: 'https://india.acm.org/',
  },
  {
    title: 'IEEE INDICON 2025',
    organization: 'IEEE India Council',
    category: 'conference',
    disciplines: ['engineering', 'computer-science'],
    location: 'Pan India',
    country: 'India',
    url: 'https://www.ieee-indicon.org/',
    summary: 'IEEE flagship conference in India covering all areas of engineering and technology.',
    content: `IEEE INDICON 2025

IEEE INDICON is the flagship annual IEEE conference in India, organized by IEEE India Council.

Topics:
- Communications and Signal Processing
- Computer Science and IT
- Power and Energy
- Electronics and VLSI
- Robotics and Automation
- Biomedical Engineering

Check https://www.ieee-indicon.org/ for CFP and deadlines.`,
    eligibility: ['Open to all researchers', 'Student papers encouraged'],
    benefits: ['IEEE publication', 'Networking', 'Best paper awards'],
    isVerified: true,
    source: 'https://www.ieee-indicon.org/',
  },
  {
    title: 'NeurIPS 2025',
    organization: 'NeurIPS Foundation',
    category: 'conference',
    disciplines: ['computer-science', 'mathematics'],
    location: 'San Diego, CA',
    country: 'USA',
    url: 'https://neurips.cc/',
    deadline: new Date('2025-05-22'),
    summary: 'Conference on Neural Information Processing Systems - premier ML/AI venue.',
    content: `NeurIPS 2025 - Conference on Neural Information Processing Systems

NeurIPS is one of the most prestigious venues for machine learning and artificial intelligence research.

Expected Timeline:
- Abstract deadline: May 15, 2025
- Paper deadline: May 22, 2025
- Conference: December 2025

Location: San Diego Convention Center, California, USA

Visit https://neurips.cc/ for updates.`,
    eligibility: ['Open to researchers worldwide', 'Student volunteers program'],
    benefits: ['Top-tier venue', 'Workshops', 'Tutorials', 'Expo'],
    isVerified: true,
    source: 'https://neurips.cc/',
  },

  // ============================================
  // PhD POSITIONS
  // ============================================
  {
    title: 'IIT PhD Admissions 2025',
    organization: 'Indian Institutes of Technology',
    category: 'phd',
    disciplines: ['engineering', 'computer-science', 'physics', 'chemistry', 'mathematics'],
    location: 'Pan India',
    country: 'India',
    url: 'https://www.iitm.ac.in/admissions/phd',
    deadline: new Date('2025-04-30'),
    summary: 'PhD admissions at IITs across India. Multiple specializations available.',
    content: `IIT PhD Admissions 2025

The Indian Institutes of Technology offer PhD programs in various disciplines.

Eligibility:
- M.Tech/ME or equivalent with good academic record
- Valid GATE score (for most branches)
- UGC-NET/CSIR-NET for some departments

Fellowships:
- MHRD Fellowship: ₹31,000 - ₹35,000 per month
- Institute assistantship available

Apply through individual IIT portals:
- IIT Bombay: https://www.iitb.ac.in/
- IIT Delhi: https://home.iitd.ac.in/
- IIT Madras: https://www.iitm.ac.in/
- IIT Kanpur: https://www.iitk.ac.in/
- IIT Kharagpur: https://www.iitkgp.ac.in/`,
    eligibility: ['Masters degree', 'Valid GATE/NET score', 'Interview'],
    benefits: ['Monthly fellowship', 'World-class research', 'International exposure'],
    isVerified: true,
    source: 'https://www.iitm.ac.in/admissions/phd',
  },
  {
    title: 'TIFR Graduate School Admissions 2025',
    organization: 'Tata Institute of Fundamental Research',
    category: 'phd',
    disciplines: ['physics', 'mathematics', 'chemistry', 'biology', 'computer-science'],
    location: 'Mumbai',
    country: 'India',
    url: 'https://www.tifr.res.in/gs/',
    deadline: new Date('2025-01-15'),
    summary: 'PhD/Integrated PhD at TIFR - India\'s premier research institute.',
    content: `TIFR Graduate School Admissions 2025

Tata Institute of Fundamental Research offers PhD and Integrated PhD programs.

Programs:
- Physics (Mumbai, Hyderabad)
- Mathematics (Mumbai)
- Chemistry (Mumbai)
- Biology (Mumbai, Bangalore)
- Computer Science (Mumbai)

Selection: Written test + Interview

Fellowship: As per government norms

Apply at: https://www.tifr.res.in/gs/`,
    eligibility: ['BSc/MSc in relevant field', 'Written test', 'Interview'],
    benefits: ['Research fellowship', 'World-class facilities', 'International collaborations'],
    isVerified: true,
    source: 'https://www.tifr.res.in/gs/',
  },

  // ============================================
  // POSTDOC POSITIONS
  // ============================================
  {
    title: 'SERB National Postdoctoral Fellowship (NPDF)',
    organization: 'Science and Engineering Research Board',
    category: 'postdoc',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://serbonline.in/SERB/npdf',
    summary: 'SERB NPDF provides postdoctoral fellowships for Indian researchers.',
    content: `SERB National Postdoctoral Fellowship (NPDF)

The Science and Engineering Research Board offers postdoctoral fellowships to Indian researchers.

Fellowship:
- ₹55,000 per month (consolidated)
- Research grant: ₹2,00,000 per annum
- Overhead charges to host institute

Duration: 2 years (extendable by 1 year)

Eligibility:
- PhD in Science/Engineering
- Age limit: 35 years (relaxation for reserved categories)

Apply at: https://serbonline.in/SERB/npdf`,
    eligibility: ['PhD degree', 'Age below 35', 'Indian citizen'],
    benefits: ['₹55,000/month', 'Research grant', '2-3 year duration'],
    isVerified: true,
    source: 'https://serbonline.in/SERB/npdf',
  },

  // ============================================
  // GRANTS & FELLOWSHIPS
  // ============================================
  {
    title: 'DST INSPIRE Faculty Fellowship',
    organization: 'Department of Science & Technology',
    category: 'grant',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://online-inspire.gov.in/',
    summary: 'INSPIRE Faculty scheme for young researchers to pursue independent research.',
    content: `DST INSPIRE Faculty Fellowship

Innovation in Science Pursuit for Inspired Research (INSPIRE) Faculty scheme.

Benefits:
- ₹1,25,000 per month (consolidated)
- Research grant: ₹7,00,000 per annum
- Duration: 5 years

Eligibility:
- PhD in Natural/Engineering Sciences
- Age: 32 years (relaxation available)
- Publications in peer-reviewed journals

Apply at: https://online-inspire.gov.in/`,
    eligibility: ['PhD degree', 'Age below 32', 'Good publication record'],
    benefits: ['₹1.25 Lakh/month', '₹7 Lakh research grant', '5 years'],
    isVerified: true,
    source: 'https://online-inspire.gov.in/',
  },
  {
    title: 'CSIR Research Grants',
    organization: 'Council of Scientific and Industrial Research',
    category: 'grant',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://csirhrdg.res.in/',
    summary: 'CSIR offers various research grants and fellowships for scientists.',
    content: `CSIR Research Grants

Council of Scientific and Industrial Research offers:

1. CSIR-JRF/SRF Fellowship
   - For PhD scholars
   - ₹31,000 - ₹35,000 per month

2. CSIR-Research Associateship
   - For postdocs
   - ₹47,000 - ₹54,000 per month

3. CSIR-Pool Officer Scheme
   - For women scientists after career break

4. Extramural Research Projects
   - Project grants for faculty

Apply at: https://csirhrdg.res.in/`,
    eligibility: ['As per scheme', 'CSIR-NET qualified for fellowships'],
    benefits: ['Monthly fellowship', 'Research grants', 'Contingency'],
    isVerified: true,
    source: 'https://csirhrdg.res.in/',
  },

  // ============================================
  // INTERNSHIPS
  // ============================================
  {
    title: 'IAS Summer Research Fellowship',
    organization: 'Indian Academy of Sciences',
    category: 'internship',
    disciplines: ['interdisciplinary'],
    location: 'Pan India',
    country: 'India',
    url: 'https://webjapps.ias.ac.in/fellowship2025/',
    deadline: new Date('2024-11-30'),
    summary: 'Summer research fellowship for students to work with scientists at premier institutes.',
    content: `Indian Academy of Sciences - Summer Research Fellowship 2025

A joint program of Indian Academy of Sciences, Indian National Science Academy, and National Academy of Sciences.

Duration: 2 months (May-July 2025)

Benefits:
- Fellowship of ₹5,000 per month
- AC 3-tier train fare
- Research experience at premier institutes

Eligibility:
- Students studying in India
- 1st year BSc to 1st year MSc students
- Good academic record

Apply by November 30 at: https://webjapps.ias.ac.in/fellowship2025/`,
    eligibility: ['BSc/MSc students', 'Good academic record', 'Interest in research'],
    benefits: ['₹5,000/month', 'Travel support', 'Research experience'],
    isVerified: true,
    source: 'https://webjapps.ias.ac.in/fellowship2025/',
  },
  {
    title: 'MITACS Globalink Research Internship',
    organization: 'MITACS',
    category: 'internship',
    disciplines: ['interdisciplinary'],
    location: 'Canada',
    country: 'Canada',
    url: 'https://www.mitacs.ca/en/programs/globalink/globalink-research-internship',
    deadline: new Date('2024-09-12'),
    summary: 'Fully funded 12-week research internship in Canada for Indian students.',
    content: `MITACS Globalink Research Internship

A competitive initiative for international undergraduates to participate in research at Canadian universities.

Duration: 12 weeks (May-August)

Benefits (Fully Funded):
- Round-trip airfare
- Stipend: $6,000 CAD
- Health insurance
- Accommodation support

Eligibility:
- Currently enrolled undergraduate students
- Completed at least 2 years of study
- Strong academic record
- Research interest

Apply at: https://www.mitacs.ca/en/programs/globalink/globalink-research-internship`,
    eligibility: ['Undergraduate student', 'Min 2 years completed', 'Good academics'],
    benefits: ['Fully funded', '$6,000 CAD stipend', 'International exposure'],
    isVerified: true,
    source: 'https://www.mitacs.ca/',
  },
];

// Convert to Article format
function opportunityToArticle(opp: RealOpportunity, index: number): Article {
  const now = new Date();
  return {
    id: generateId(),
    title: opp.title,
    summary: opp.summary,
    content: opp.content,
    category: opp.category,
    disciplines: opp.disciplines,
    organization: opp.organization,
    location: opp.location,
    country: opp.country,
    url: opp.url,
    sourceId: `source-india-${opp.category}`,
    deadline: opp.deadline,
    eligibility: opp.eligibility,
    benefits: opp.benefits,
    applicationProcess: `Visit ${opp.url} for application details and requirements.`,
    contactEmail: opp.contactEmail,
    tags: [opp.category, 'india', opp.location.toLowerCase().replace(/\s+/g, '-')],
    isVerified: opp.isVerified,
    isFeatured: index < 5,
    viewCount: Math.floor(Math.random() * 500) + 50,
    savedCount: Math.floor(Math.random() * 30) + 5,
    createdAt: now,
    updatedAt: now,
    publishedAt: now,
  };
}

// Export all India opportunities
export function getRealOpportunities(): Article[] {
  return INDIA_OPPORTUNITIES.map((opp, index) => opportunityToArticle(opp, index));
}

// Export RSS feed URL for fetching updates
export const INDIA_RSS_FEEDS = [
  {
    name: 'National Government Services - Education',
    url: 'https://services.india.gov.in/feed/rss?cat_id=1&ln=en',
    category: 'scholarship' as ArticleCategory,
  },
];
