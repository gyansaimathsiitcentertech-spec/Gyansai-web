import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://gyansaimathsiitcenter.co.in';
const OG_IMAGE = `${SITE_URL}/src/assets/images/gyansai_hero_classroom_1795428135673.jpg`;
const ORG_ID = `${SITE_URL}/#organization`;
const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FOUNDER_ID = `${SITE_URL}/#founder`;
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Gyansai%20Maths%20IIT%20Center%2C%20Opp.%20Sant%20Eknath%20Rang%20Mandir%20Road%2C%20Below%20Laptop%20Bazar%2C%20New%20Usmanpura%2C%20Chhatrapati%20Sambhajinagar%2C%20Maharashtra%20431001';

const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura',
  addressLocality: 'Chhatrapati Sambhajinagar',
  addressRegion: 'Maharashtra',
  postalCode: '431001',
  addressCountry: 'IN',
};

const BASE_ORG = {
  '@type': 'EducationalOrganization',
  '@id': ORG_ID,
  name: 'Gyansai Maths IIT Center',
  alternateName: ['Gyansai Maths Classes', 'KT Sir Maths Coaching'],
  url: `${SITE_URL}/`,
  foundingDate: '2009',
  founder: { '@id': FOUNDER_ID },
  telephone: '+91 9970603939',
  email: 'gyansaimathsiitcentertech@gmail.com',
  address: ADDRESS,
  areaServed: [
    { '@type': 'City', name: 'Chhatrapati Sambhajinagar', alternateName: 'Aurangabad' },
    { '@type': 'AdministrativeArea', name: 'Maharashtra' },
  ],
  image: OG_IMAGE,
};

const BASE_LOCAL = {
  '@type': 'LocalBusiness',
  '@id': LOCAL_BUSINESS_ID,
  name: 'Gyansai Maths IIT Center',
  parentOrganization: { '@id': ORG_ID },
  url: `${SITE_URL}/`,
  telephone: '+91 9970603939',
  email: 'gyansaimathsiitcentertech@gmail.com',
  image: OG_IMAGE,
  address: ADDRESS,
  hasMap: MAPS_URL,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '07:30',
      closes: '20:30',
    },
  ],
};

const BASE_WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Gyansai Maths IIT Center',
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
};

const BASE_FOUNDER = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: 'Prof. Taterao Kendre (KT Sir)',
  alternateName: 'KT Sir',
  jobTitle: 'Founder, Director & Chief Mathematics Mentor',
  description:
    'Founder of Gyansai Maths IIT Center in New Usmanpura, Chhatrapati Sambhajinagar with 17+ years of Mathematics teaching experience since 2009.',
  worksFor: { '@id': ORG_ID },
  knowsAbout: [
    'IIT-JEE Main Mathematics',
    'IIT-JEE Advanced Mathematics',
    'MHT-CET Mathematics',
    'Class 11 and 12 Board Mathematics',
    'Calculus and Coordinate Geometry',
    'Engineering Mathematics (DBATU & BAMU)',
  ],
  url: `${SITE_URL}/faculty`,
};

function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

function courseNode(slug, name, description, level, exams) {
  return {
    '@type': 'Course',
    '@id': `${SITE_URL}/courses/${slug}#course`,
    name,
    description,
    url: `${SITE_URL}/courses/${slug}`,
    provider: { '@id': ORG_ID },
    educationalLevel: level,
    teaches: exams,
    inLanguage: 'en-IN',
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: {
        '@type': 'Place',
        name: 'Gyansai Maths IIT Center, New Usmanpura',
        address: ADDRESS,
      },
    },
  };
}

function articleNode(slug, headline, description, datePublished, isKtSir, authorName) {
  return {
    '@type': 'Article',
    '@id': `${SITE_URL}/blogs/${slug}#article`,
    headline,
    description,
    datePublished,
    dateModified: datePublished,
    image: OG_IMAGE,
    inLanguage: 'en-IN',
    author: isKtSir
      ? { '@id': FOUNDER_ID }
      : { '@type': 'Person', name: authorName, worksFor: { '@id': ORG_ID } },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blogs/${slug}` },
  };
}

function escHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const ROUTES = [
  {
    path: '/',
    title: 'Maths Classes in Chhatrapati Sambhajinagar | Gyansai',
    description:
      'Class 11th and 12th Maths coaching by KT Sir in Chhatrapati Sambhajinagar for JEE Main, JEE Advanced, MHT-CET and Board Exams. Enquire about 2027 admissions.',
    h1: 'Class 11th & 12th Maths Coaching in Chhatrapati Sambhajinagar',
    summary:
      'Admissions 2027–28 open at Gyansai Maths IIT Center, New Usmanpura, Chhatrapati Sambhajinagar (Aurangabad) — guided by Prof. Taterao Kendre (KT Sir) since 2009 for Class 11th & 12th Maths, JEE Main, JEE Advanced, MHT-CET, Boards, Foundation (Classes 8–10), and Engineering Mathematics (DBATU / BAMU).',
    graph: [BASE_ORG, BASE_LOCAL, BASE_WEBSITE, BASE_FOUNDER],
  },
  {
    path: '/11th-maths-classes',
    title: '11th Maths Classes in Chhatrapati Sambhajinagar | Gyansai',
    description:
      'Join Class 11th Science Mathematics classes by KT Sir in New Usmanpura, Chhatrapati Sambhajinagar for HSC/CBSE Boards, JEE Main, JEE Advanced and MHT-CET 2027–28.',
    h1: 'Class 11th Maths Classes in Chhatrapati Sambhajinagar',
    summary:
      'First-principles Class 11 Science Mathematics coaching covering Algebra, Trigonometry, Coordinate Geometry, and Calculus by Prof. Taterao Kendre (KT Sir) at New Usmanpura.',
    graph: [
      BASE_ORG,
      BASE_LOCAL,
      BASE_FOUNDER,
      {
        '@type': 'Course',
        '@id': `${SITE_URL}/11th-maths-classes#course`,
        name: 'Class 11th Maths Classes in Chhatrapati Sambhajinagar',
        description:
          'Dedicated Class 11th Science Mathematics coaching for HSC/CBSE Boards, JEE Main, JEE Advanced and MHT-CET.',
        url: `${SITE_URL}/11th-maths-classes`,
        provider: { '@id': ORG_ID },
        educationalLevel: 'Class 11 Science',
        inLanguage: 'en-IN',
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: '11th Maths Classes', path: '/11th-maths-classes' },
      ]),
    ],
  },
  {
    path: '/12th-maths-classes',
    title: '12th Maths Classes in Chhatrapati Sambhajinagar | Gyansai',
    description:
      'Focused Class 12th Science Maths coaching by KT Sir in New Usmanpura, Chhatrapati Sambhajinagar for HSC/CBSE Boards, JEE Main, JEE Advanced and MHT-CET.',
    h1: 'Class 12th Maths Classes in Chhatrapati Sambhajinagar',
    summary:
      'Master Calculus, Vectors, 3D Geometry, Matrices, and Probability with dual focus on Board examinations, JEE Main, JEE Advanced, and MHT-CET.',
    graph: [
      BASE_ORG,
      BASE_LOCAL,
      BASE_FOUNDER,
      {
        '@type': 'Course',
        '@id': `${SITE_URL}/12th-maths-classes#course`,
        name: 'Class 12th Maths Classes in Chhatrapati Sambhajinagar',
        description:
          'Class 12th Science Mathematics coaching for HSC/CBSE Boards, JEE Main, JEE Advanced and MHT-CET.',
        url: `${SITE_URL}/12th-maths-classes`,
        provider: { '@id': ORG_ID },
        educationalLevel: 'Class 12 Science',
        inLanguage: 'en-IN',
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: '12th Maths Classes', path: '/12th-maths-classes' },
      ]),
    ],
  },
  {
    path: '/jee-maths-coaching',
    title: 'JEE Main & Advanced Maths Coaching in Chhatrapati Sambhajinagar | Gyansai',
    description:
      'IIT-JEE Main & Advanced Maths coaching in New Usmanpura, Chhatrapati Sambhajinagar by KT Sir. Two-Year & Dropper batches for 2027–28.',
    h1: 'JEE Main & Advanced Maths Coaching in Chhatrapati Sambhajinagar',
    summary:
      'Structured Two-Year Integrated and One-Year Dropper IIT-JEE Mathematics preparation with graded Level 1–3 DPPs, doubt clearing, and CBT mock tests.',
    graph: [
      BASE_ORG,
      BASE_LOCAL,
      BASE_FOUNDER,
      {
        '@type': 'Course',
        '@id': `${SITE_URL}/jee-maths-coaching#course`,
        name: 'JEE Main & Advanced Maths Coaching in Chhatrapati Sambhajinagar',
        description:
          'IIT-JEE Main and Advanced Mathematics coaching led by Prof. Taterao Kendre (KT Sir).',
        url: `${SITE_URL}/jee-maths-coaching`,
        provider: { '@id': ORG_ID },
        educationalLevel: 'Class 11, 12 & Dropper',
        inLanguage: 'en-IN',
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'JEE Maths Coaching', path: '/jee-maths-coaching' },
      ]),
    ],
  },
  {
    path: '/mht-cet-maths-coaching',
    title: 'MHT-CET Maths Coaching in Chhatrapati Sambhajinagar | Gyansai',
    description:
      'MHT-CET Maths coaching in New Usmanpura, Chhatrapati Sambhajinagar for COEP, VJTI, PICT & SPIT aspirants. Timed 90-minute drills & HSC Board alignment.',
    h1: 'MHT-CET Maths Coaching in Chhatrapati Sambhajinagar',
    summary:
      'Line-by-line Maharashtra State Board (HSC) mastery paired with 25+ timed 90-minute CBT-pattern MHT-CET Mathematics mock assessments.',
    graph: [
      BASE_ORG,
      BASE_LOCAL,
      BASE_FOUNDER,
      {
        '@type': 'Course',
        '@id': `${SITE_URL}/mht-cet-maths-coaching#course`,
        name: 'MHT-CET Maths Coaching in Chhatrapati Sambhajinagar',
        description:
          'MHT-CET Engineering Mathematics coaching targeting speed, accuracy, and HSC textbook fluency.',
        url: `${SITE_URL}/mht-cet-maths-coaching`,
        provider: { '@id': ORG_ID },
        educationalLevel: 'Class 11 & 12 Science',
        inLanguage: 'en-IN',
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'MHT-CET Maths Coaching', path: '/mht-cet-maths-coaching' },
      ]),
    ],
  },
  {
    path: '/scholarship-test',
    title: 'GMAT Scholarship Test 2027–28 | Gyansai Maths IIT Center',
    description:
      'Register for the Gyansai Maths Aptitude & Scholarship Test (GMAT) in New Usmanpura, Chhatrapati Sambhajinagar for Class 10 moving to Class 11 IIT-JEE and MHT-CET batches.',
    h1: 'Gyansai Maths Aptitude & Scholarship Test (GMAT)',
    summary:
      'Diagnostic Mathematics aptitude and merit scholarship examination for Class 10 students moving into Class 11 Science (2027–28) at our New Usmanpura campus.',
    graph: [
      BASE_ORG,
      BASE_LOCAL,
      BASE_FOUNDER,
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Scholarship Test', path: '/scholarship-test' },
      ]),
    ],
  },
  {
    path: '/about',
    title: 'About Gyansai Maths IIT Center & KT Sir | Chhatrapati Sambhajinagar',
    description:
      'Learn about Gyansai Maths IIT Center, founded in 2009 by Prof. Taterao Kendre (KT Sir) in New Usmanpura, Chhatrapati Sambhajinagar for disciplined Mathematics mentoring.',
    h1: 'About Gyansai Maths IIT Center & Prof. Taterao Kendre (KT Sir)',
    summary:
      'Founded in 2009 in New Usmanpura, Chhatrapati Sambhajinagar, Gyansai Maths IIT Center teaches every theorem from first principles with small batches, Daily Practice Papers (DPPs), supervised doubt clearing, and weekly parent updates.',
    graph: [BASE_ORG, BASE_LOCAL, BASE_FOUNDER, breadcrumb([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
  },
  {
    path: '/courses',
    title: 'Maths Courses: JEE Main, Advanced, MHT-CET & 11th–12th Boards | Gyansai',
    description:
      'Explore Maths batches in New Usmanpura, Chhatrapati Sambhajinagar for Class 11–12 Boards, JEE Main & Advanced, MHT-CET, Dropper, Foundation & DBATU Maths.',
    h1: 'Structured Mathematics Programmes in Chhatrapati Sambhajinagar',
    summary:
      'Compare active batches: Two-Year IIT-JEE Integrated, MHT-CET & Board Mastery, Dropper / Repeater JEE Rank Booster, BITSAT & NDA Accelerator, Career Foundation (Classes 8–10), and Engineering Mathematics (M1, M2, M3).',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Courses', path: '/courses' }])],
  },
  {
    path: '/courses/iit-jee-two-year-integrated',
    title: 'Two-Year IIT-JEE (Main + Advanced) Integrated | Gyansai Maths IIT Center',
    description:
      'Flagship two-year Class 11th & 12th IIT-JEE Main and Advanced Mathematics coaching in New Usmanpura, Chhatrapati Sambhajinagar by KT Sir with DPPs and weekly mock tests.',
    h1: 'Two-Year IIT-JEE (Main + Advanced) Integrated Programme',
    summary:
      'Covers complete Class 11th and 12th JEE Main, JEE Advanced, MHT-CET, and Board Mathematics from first principles with graded Daily Practice Papers, supervised doubt clearing, and weekly assessments.',
    graph: [
      BASE_ORG,
      courseNode(
        'iit-jee-two-year-integrated',
        'Two-Year IIT-JEE (Main + Advanced) Integrated',
        'Flagship two-year Class 11th and 12th Mathematics programme for IIT-JEE Main, JEE Advanced, MHT-CET, and Board exams.',
        'Class 11 & 12 Science',
        'JEE Main, JEE Advanced, MHT-CET & 12th Boards'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'Two-Year IIT-JEE Integrated', path: '/courses/iit-jee-two-year-integrated' },
      ]),
    ],
  },
  {
    path: '/courses/mht-cet-board-mastery',
    title: 'MHT-CET & 11th–12th Board Mastery Batch | Gyansai Maths IIT Center',
    description:
      'MHT-CET Maths coaching and Class 11th–12th HSC/CBSE Board Mathematics preparation in New Usmanpura, Chhatrapati Sambhajinagar with 25+ CBT pattern mock tests.',
    h1: 'MHT-CET & 11th–12th Board Mastery Batch',
    summary:
      'Dual-track classroom preparation balancing line-by-line HSC/NCERT theorem writing with timed 90-minute MHT-CET objective MCQ speed drills and full-length mock tests.',
    graph: [
      BASE_ORG,
      courseNode(
        'mht-cet-board-mastery',
        'MHT-CET & 11th–12th Board Mastery Batch',
        'Dual-track Class 11th and 12th Mathematics coaching for MHT-CET and HSC/CBSE Board exams.',
        'Class 11 & 12 Science',
        'MHT-CET & HSC / CBSE Board Exams'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'MHT-CET & Board Mastery', path: '/courses/mht-cet-board-mastery' },
      ]),
    ],
  },
  {
    path: '/courses/jee-dropper-repeater-batch',
    title: 'One-Year Dropper / Repeater JEE Rank Booster | Gyansai Maths IIT Center',
    description:
      'Intensive one-year Class 12 pass Dropper/Repeater IIT-JEE Mathematics batch in Chhatrapati Sambhajinagar with diagnostic gap audits, daily practice & bi-weekly full mocks.',
    h1: 'One-Year Dropper / Repeater JEE Rank Booster',
    summary:
      'Full-day morning and supervised practice programme rebuilding complete Class 11 and 12 Mathematics for JEE Main January & April attempts, JEE Advanced, MHT-CET, and BITSAT.',
    graph: [
      BASE_ORG,
      courseNode(
        'jee-dropper-repeater-batch',
        'One-Year Dropper / Repeater JEE Rank Booster',
        'Intensive one-year Mathematics programme for Class 12 pass students targeting JEE Main, Advanced, MHT-CET, and BITSAT.',
        'Class 12 Pass / Repeater',
        'JEE Main, JEE Advanced, MHT-CET, BITSAT'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'JEE Dropper / Repeater Batch', path: '/courses/jee-dropper-repeater-batch' },
      ]),
    ],
  },
  {
    path: '/courses/bitsat-nda-mathematics-accelerator',
    title: 'BITSAT & NDA Mathematics Accelerator | Gyansai Maths IIT Center',
    description:
      'Focused quantitative speed-training batch for UPSC NDA Paper-I and BITSAT Mathematics in New Usmanpura, Chhatrapati Sambhajinagar with 15-year solved paper archives.',
    h1: 'BITSAT & NDA Mathematics Accelerator',
    summary:
      'Evening and weekend Mathematics module building high-accuracy speed across Algebra, Matrices, Calculus, Probability, and Statistics for BITSAT and UPSC NDA.',
    graph: [
      BASE_ORG,
      courseNode(
        'bitsat-nda-mathematics-accelerator',
        'BITSAT & NDA Mathematics Accelerator',
        'Focused competitive Mathematics programme tailored for UPSC NDA Paper-I and BITSAT.',
        'Class 11 & 12',
        'BITSAT & UPSC NDA Paper-I'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'BITSAT & NDA Accelerator', path: '/courses/bitsat-nda-mathematics-accelerator' },
      ]),
    ],
  },
  {
    path: '/courses/career-foundation-programme',
    title: 'Career Foundation Programme (Classes 8–10) | Gyansai Maths IIT Center',
    description:
      'Early Mathematics foundation coaching for Classes 8, 9 & 10 (SSC, CBSE, ICSE) in Chhatrapati Sambhajinagar covering school boards, NTSE, IMO/IOQM & early JEE prep.',
    h1: 'Career Foundation Programme (Classes 8–10)',
    summary:
      'Small after-school Mathematics batches cultivating algebraic fluency, geometry intuition, and Olympiad problem-solving ahead of Class 11–12 IIT-JEE and MHT-CET.',
    graph: [
      BASE_ORG,
      courseNode(
        'career-foundation-programme',
        'Career Foundation Programme (Classes 8–10)',
        'Foundation Mathematics and analytical reasoning programme for Classes 8, 9, and 10.',
        'Classes 8, 9 & 10',
        'School Boards, NTSE, IMO / IOQM & Early IIT-JEE Prep'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'Career Foundation Programme', path: '/courses/career-foundation-programme' },
      ]),
    ],
  },
  {
    path: '/courses/engineering-mathematics-batu',
    title: 'Engineering Mathematics (DBATU / BAMU M1, M2, M3) | Gyansai Maths IIT Center',
    description:
      'Semester-wise Engineering Mathematics M1, M2 & M3 classes for DBATU and Dr. BAMU B.Tech/B.E. students in Chhatrapati Sambhajinagar with past paper banks and revision tracks.',
    h1: 'Engineering Mathematics (DBATU / BAMU — M1, M2, M3)',
    summary:
      'Clear, scoring coverage of Linear Algebra, Differential Equations, Laplace & Fourier Transforms, Complex Variables, and Vector Calculus in college-friendly batch slots.',
    graph: [
      BASE_ORG,
      courseNode(
        'engineering-mathematics-batu',
        'Engineering Mathematics (DBATU / BAMU — M1, M2, M3)',
        'Semester-wise Engineering Mathematics M1, M2, and M3 coaching for DBATU and Dr. BAMU students.',
        'F.E. / S.E. Engineering',
        'DBATU, Dr. BAMU & Autonomous Engineering Exams'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '/courses' },
        { name: 'Engineering Mathematics', path: '/courses/engineering-mathematics-batu' },
      ]),
    ],
  },
  {
    path: '/exams',
    title: 'GMAT Scholarship Test & Online e-Exam Portal | Gyansai Maths IIT Center',
    description:
      'Attempt JEE Main, Advanced & MHT-CET mock tests on the Gyansai e-Exam Portal and check GMAT scholarship exam schedules in Chhatrapati Sambhajinagar.',
    h1: 'Online Test Portal & GMAT Scholarship Examination Schedule',
    summary:
      'Access the official Gyansai e-Exam Online Test Portal (gyansaipp.vercel.app) and view upcoming GMAT admission-cum-scholarship test dates, syllabus, and instructions.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Exams', path: '/exams' }])],
  },
  {
    path: '/lectures',
    title: 'Mathematics Video Lectures: JEE, MHT-CET & DBATU | Gyansai Maths IIT Center',
    description:
      'Watch Mathematics derivation lectures and problem-solving sessions covering Calculus, Coordinate Geometry, Algebra & Engineering Maths by KT Sir and faculty.',
    h1: 'Featured Mathematics Video Lectures',
    summary:
      'Recorded concept derivations covering Definite Integration, Conic Sections, Matrices & Determinants for MHT-CET, and Laplace Transforms for Engineering Mathematics M3.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Lectures', path: '/lectures' }])],
  },
  {
    path: '/results',
    title: 'Verified Student Results: IIT-JEE, MHT-CET & Boards | Gyansai Maths IIT Center',
    description:
      'Browse verified student results and percentiles in JEE Main, JEE Advanced, MHT-CET, HSC Boards, BITSAT & NDA at Gyansai Maths IIT Center, Chhatrapati Sambhajinagar.',
    h1: 'Verified Student Results & Rankers',
    summary:
      'Filter verified student achievements by examination (IIT-JEE, MHT-CET, Board Exams, BITSAT & NDA) and academic year, published with student consent.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Results', path: '/results' }])],
  },
  {
    path: '/faculty',
    title: 'Faculty & KT Sir (Prof. Taterao Kendre) | Gyansai Maths IIT Center',
    description:
      'Meet Prof. Taterao Kendre (KT Sir) and the Maths faculty at Gyansai Maths IIT Center, New Usmanpura, mentoring JEE, MHT-CET & Board batches since 2009.',
    h1: 'Faculty & Mentors – Prof. Taterao Kendre (KT Sir)',
    summary:
      'Led by Founder Prof. Taterao Kendre (KT Sir), our Mathematics faculty stay with every batch from first derivation through final board, JEE Main, Advanced, and MHT-CET exams.',
    graph: [BASE_ORG, BASE_FOUNDER, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Faculty', path: '/faculty' }])],
  },
  {
    path: '/testimonials',
    title: 'Student & Parent Testimonials | Gyansai Maths IIT Center',
    description:
      'Read verified reflections from students and parents at Gyansai Maths IIT Center, Chhatrapati Sambhajinagar on teaching clarity and exam outcomes.',
    h1: 'What Students and Parents Say',
    summary:
      'First-hand feedback from students and families at Gyansai Maths IIT Center regarding conceptual clarity, weekly tests, doubt clearing, and parent communication.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Testimonials', path: '/testimonials' }])],
  },
  {
    path: '/gallery',
    title: 'Campus Gallery: Classrooms & Mentoring | Gyansai Maths IIT Center',
    description:
      'View classrooms, supervised study rooms, mentoring sessions, and topper felicitations at Gyansai Maths IIT Center, New Usmanpura, Chhatrapati Sambhajinagar.',
    h1: 'Inside Gyansai Maths IIT Center – Campus Gallery',
    summary:
      'Photographs of Mathematics classrooms, small-group doubt clearing, supervised study hall, study materials, and annual topper felicitation ceremonies at New Usmanpura.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }])],
  },
  {
    path: '/blogs',
    title: 'Maths Strategy Blogs & Exam Guides | Gyansai Maths IIT Center',
    description:
      'Read IIT-JEE Calculus strategies, MHT-CET 90-minute Mathematics blueprints, and parent coaching guides written by Prof. Taterao Kendre (KT Sir) and faculty.',
    h1: 'Study Strategy, Schedules & Mathematics Guides',
    summary:
      'Practical study frameworks covering IIT-JEE Calculus without rote memorisation, MHT-CET 90-minute pacing for 99+ percentile, and selecting an 11th–12th coaching batch.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Blogs', path: '/blogs' }])],
  },
  {
    path: '/blogs/master-jee-calculus-without-rote',
    title: 'How to Master IIT-JEE Calculus Without Memorising 200 Formulas | Gyansai',
    description:
      'Why top rankers derive core limits, continuity, and definite integral properties visually — and the 45-minute daily drill we follow at Gyansai.',
    type: 'article',
    h1: 'How to Master IIT-JEE Calculus Without Memorising 200 Formulas',
    summary:
      'Graphical intuition, a three-column error log, daily practice papers (DPPs), and timely doubt solving to turn Calculus into a scoring strength in JEE Main and Advanced.',
    graph: [
      BASE_ORG,
      BASE_FOUNDER,
      articleNode(
        'master-jee-calculus-without-rote',
        'How to Master IIT-JEE Calculus Without Memorising 200 Formulas',
        'Why top rankers derive core limits, continuity, and definite integral properties visually — and the 45-minute daily drill we follow at Gyansai.',
        '2026-11-10',
        true,
        'Prof. Taterao Kendre (KT Sir)'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Blogs', path: '/blogs' },
        { name: 'Master JEE Calculus', path: '/blogs/master-jee-calculus-without-rote' },
      ]),
    ],
  },
  {
    path: '/blogs/mht-cet-99-percentile-maths-plan',
    title: 'The 90-Minute MHT-CET Mathematics Blueprint for 99+ Percentile | Gyansai',
    description:
      'With 50 questions carrying 100 marks and zero negative marking, Mathematics is the decisive half of your MHT-CET score. Here is how to pace every minute.',
    type: 'article',
    h1: 'The 90-Minute MHT-CET Mathematics Blueprint for 99+ Percentile',
    summary:
      'Split the 90 minutes into three structured passes, master Maharashtra State Board (HSC) textbook solved examples, and build exam-day calm through timed 90-minute mocks.',
    graph: [
      BASE_ORG,
      articleNode(
        'mht-cet-99-percentile-maths-plan',
        'The 90-Minute MHT-CET Mathematics Blueprint for 99+ Percentile',
        'With 50 questions carrying 100 marks and zero negative marking, Mathematics is the decisive half of your MHT-CET score.',
        '2026-10-28',
        false,
        'Prof. Pallavi Deshpande'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Blogs', path: '/blogs' },
        { name: 'MHT-CET Maths Blueprint', path: '/blogs/mht-cet-99-percentile-maths-plan' },
      ]),
    ],
  },
  {
    path: '/blogs/choosing-right-maths-coaching-sambhajinagar',
    title: 'Four Questions Parents Should Ask Before Selecting an 11th–12th Coaching Batch | Gyansai',
    description:
      'Batch size, teacher continuity, daily homework checks, and honest progress reporting matter far more than billboard promises.',
    type: 'article',
    h1: 'Four Questions Parents Should Ask Before Selecting an 11th–12th Coaching Batch',
    summary:
      'Practical evaluation checklist covering senior faculty continuity, daily practice review, transparent parent test reporting, and structured doubt-clearing support.',
    graph: [
      BASE_ORG,
      articleNode(
        'choosing-right-maths-coaching-sambhajinagar',
        'Four Questions Parents Should Ask Before Selecting an 11th–12th Coaching Batch',
        'Batch size, teacher continuity, daily homework checks, and honest progress reporting matter far more than billboard promises.',
        '2026-10-14',
        false,
        'Gyansai Academic Desk'
      ),
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Blogs', path: '/blogs' },
        { name: 'Choosing Maths Coaching', path: '/blogs/choosing-right-maths-coaching-sambhajinagar' },
      ]),
    ],
  },
  {
    path: '/contact',
    title: 'Contact Gyansai Maths IIT Center | New Usmanpura, Chhatrapati Sambhajinagar',
    description:
      'Visit Gyansai Maths IIT Center, Opp. Sant Eknath Rang Mandir, New Usmanpura, Chhatrapati Sambhajinagar – 431001. Call +91 9970603939.',
    h1: 'Contact Gyansai Maths IIT Center',
    summary:
      'Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra – 431001. Phone: +91 9970603939 / +91 9209731097. Open Monday to Sunday, 7:30 AM – 8:30 PM.',
    graph: [BASE_ORG, BASE_LOCAL, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])],
  },
  {
    path: '/admission',
    title: 'Admissions 2027–28: Apply Online | Gyansai Maths IIT Center',
    description:
      'Apply online for 2027–28 Class 11th & 12th Maths, IIT-JEE, MHT-CET, Dropper, Foundation & Engineering Maths batches at Gyansai, New Usmanpura.',
    h1: 'Apply for Admission – 2027–28 Academic Session',
    summary:
      'Submit the online admission form to receive an application reference code, counselling slot with Prof. Taterao Kendre (KT Sir), batch timings, and GMAT scholarship test details.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Admission', path: '/admission' }])],
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Gyansai Maths IIT Center',
    description:
      'How Gyansai Maths IIT Center collects, protects, and uses student and parent contact details submitted through enquiry and admission forms.',
    h1: 'Privacy Policy',
    summary:
      'Enquiry and admission contact information is kept strictly administrator-only and used solely to respond to academic enquiries, batch counselling, and admissions.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }])],
  },
  {
    path: '/terms',
    title: 'Terms & Conditions | Gyansai Maths IIT Center',
    description:
      'Website usage, online admission application guidelines, and batch attendance policies for Gyansai Maths IIT Center, Chhatrapati Sambhajinagar.',
    h1: 'Terms & Conditions',
    summary:
      'Guidelines covering online admission reference codes, classroom attendance and weekly assessment expectations, and study material intellectual property.',
    graph: [BASE_ORG, breadcrumb([{ name: 'Home', path: '/' }, { name: 'Terms & Conditions', path: '/terms' }])],
  },
];

const PRIVATE_ROUTES = [
  {
    path: '/login',
    title: 'Admin Sign In | Gyansai Maths IIT Center',
    description: 'Authorized administrator sign-in portal for Gyansai Maths IIT Center.',
    noindex: true,
    outputFile: path.join(DIST_DIR, 'login', 'index.html'),
  },
  {
    path: '/admin',
    title: 'Admin Console | Gyansai Maths IIT Center',
    description: 'Private content management console for Gyansai Maths IIT Center.',
    noindex: true,
    outputFile: path.join(DIST_DIR, 'admin', 'index.html'),
  },
  {
    path: '/404',
    title: 'Page Not Found | Gyansai Maths IIT Center',
    description: 'The requested page could not be found on Gyansai Maths IIT Center.',
    noindex: true,
    outputFile: path.join(DIST_DIR, '404.html'),
  },
];

function buildHtml(template, route) {
  const canonical = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
  const ogType = route.type || 'website';
  const robots = route.noindex ? 'noindex, nofollow' : 'index, follow';

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escHtml(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escHtml(route.description)}" />`
  );

  if (route.noindex) {
    html = html.replace(/<script id="gyansai-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, '');
    html = html.replace(
      /<noscript>[\s\S]*?<\/noscript>/,
      `<noscript><main style="font-family:system-ui,sans-serif;max-width:640px;margin:2rem auto;padding:1rem;"><h1>${escHtml(route.title)}</h1><p>${escHtml(route.description)}</p><p><a href="/">Return to Gyansai Maths IIT Center</a></p></main></noscript>`
    );
  } else {
    const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': route.graph });
    html = html.replace(
      /<script id="gyansai-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="gyansai-jsonld" type="application/ld+json">${jsonLd}</script>`
    );
    const noscript = `<noscript>
      <main style="font-family:system-ui,sans-serif;max-width:820px;margin:2rem auto;padding:1rem;line-height:1.6;">
        <h1>${escHtml(route.h1)}</h1>
        <p>${escHtml(route.summary)}</p>
        <p><strong>Gyansai Maths IIT Center</strong> · Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra – 431001 · Phone: <a href="tel:+919970603939">+91 9970603939</a> / <a href="tel:+919209731097">+91 9209731097</a> · Hours: Mon–Sun, 7:30 AM – 8:30 PM.</p>
        <nav aria-label="Primary site links">
          <a href="/">Home</a> · <a href="/11th-maths-classes">11th Maths Classes</a> ·
          <a href="/12th-maths-classes">12th Maths Classes</a> ·
          <a href="/jee-maths-coaching">JEE Maths Coaching</a> ·
          <a href="/mht-cet-maths-coaching">MHT-CET Maths Coaching</a> ·
          <a href="/scholarship-test">Scholarship Test</a> · <a href="/about">About</a> ·
          <a href="/courses">Courses</a> · <a href="/exams">GMAT &amp; e-Exams</a> ·
          <a href="/results">Results</a> · <a href="/faculty">Faculty (KT Sir)</a> ·
          <a href="/blogs">Blogs</a> · <a href="/admission">Admission</a> ·
          <a href="/contact">Contact</a>
        </nav>
      </main>
    </noscript>`;
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, noscript);
  }

  return html;
}

const templatePath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('Missing dist/index.html. Run vite build first.');
  process.exit(1);
}
const template = fs.readFileSync(templatePath, 'utf-8');

for (const route of ROUTES) {
  const outPath =
    route.path === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, route.path.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buildHtml(template, route), 'utf-8');
}

for (const route of PRIVATE_ROUTES) {
  fs.mkdirSync(path.dirname(route.outputFile), { recursive: true });
  fs.writeFileSync(route.outputFile, buildHtml(template, route), 'utf-8');
}

console.log(
  `Pre-rendered ${ROUTES.length} public canonical routes + ${PRIVATE_ROUTES.length} private/404 shells into dist/`
);
