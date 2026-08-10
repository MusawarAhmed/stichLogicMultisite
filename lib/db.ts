'use client';
import currentPapersData from './current_papers.json';

// Dynamic Database & Storage Pipeline for Stitch Logic Admin & LMS Engine

const STORAGE_KEYS = {
  PRODUCTS: 'stitch_db_products',
  COURSES: 'stitch_db_courses',
  MATERIALS: 'stitch_db_materials_v2',
  CAMPAIGNS: 'stitch_db_campaigns',
  USERS: 'stitch_db_users',
  LOGS: 'stitch_db_logs',
  QUIZZES: 'stitch_db_quizzes',
  PAST_PAPERS: 'stitch_db_past_papers',
};

const DEFAULT_QUIZZES = [
  { id: 'Q-CS001-1', courseCode: 'CS001', question: 'There are three types of data found in a spreadsheet.', options: ['data, words, numbers', 'equations, data, numbers', 'words, numbers, labels', 'numbers, formulas, labels'], correct: 3 },
  { id: 'Q-CS001-2', courseCode: 'CS001', question: 'A constant is another name for this type of data:', options: ['number', 'equation', 'formula', 'description'], correct: 0 },
  { id: 'Q-CS001-3', courseCode: 'CS001', question: 'Which is an absolute address?', options: ['$C$4', '10700 - 105 Ave.', 'C4', 'None of these'], correct: 0 },
  { id: 'Q-CS001-4', courseCode: 'CS001', question: 'What program do you use to create a spreadsheet?', options: ['Word', 'Excel', 'Access', 'PowerPoint'], correct: 1 },
  { id: 'Q-CS001-5', courseCode: 'CS001', question: 'Which button on the standard toolbar gives you quick access to the Sum, Average, Count, Min, and Max functions?', options: ['AutoSum', 'Insert Function', 'AutoFill', 'None of these'], correct: 0 },
];

// Initial Seed Data
const DEFAULT_PRODUCTS = [
  { id: 'PROD-101', name: 'Quantum Core Processor v2', price: 899.00, stock: 45, status: 'Active', sku: 'QCP-V2-01' },
  { id: 'PROD-102', name: 'Neural Fabric Interface Kit', price: 1249.50, stock: 12, status: 'Active', sku: 'NFI-KIT-02' },
  { id: 'PROD-103', name: 'Edge Gateway Telemetry Node', price: 450.00, stock: 0, status: 'Out of Stock', sku: 'EGT-NODE-03' },
  { id: 'PROD-104', name: 'Stitch Cybernetics Mod', price: 2100.00, stock: 8, status: 'Active', sku: 'SCM-MOD-04' },
];

const DEFAULT_COURSES = [
  { id: 'CRS-611', code: 'CS611', name: 'Software Architecture & Design', students: 840, status: 'Published', difficulty: 'Advanced' },
  { id: 'CRS-501', code: 'CS501', name: 'Advance Data Structures', students: 1120, status: 'Published', difficulty: 'Medium' },
  { id: 'CRS-401', code: 'CS401', name: 'Computer Graphics', students: 340, status: 'Published', difficulty: 'Hard' },
];

const DEFAULT_MATERIALS = [
  { id: 'MAT-CS001', course_code: 'CS001', title: 'Computer Proficiency License', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=13zNyzHinlPhMJRNjOnUpC7-7jL7J-3ZR&export=download' },
  { id: 'MAT-CS101', course_code: 'CS101', title: 'Introduction to Computing', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1YHJkq3eWKnJElKkd87wYu5L7n_4pl1hx&export=download' },
  { id: 'MAT-CS201', course_code: 'CS201', title: 'Introduction to Programming', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1kfAQb0fRfqdi_IMK5RbnzW0HF_zlMc3S&export=download' },
  { id: 'MAT-CS202', course_code: 'CS202', title: 'Fundamentals of Front End Development', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1j5xR7Q6yNCqfs8AyNTCMhEI2_IzKr9UO&export=download' },
  { id: 'MAT-CS204', course_code: 'CS204', title: 'Cyber Law', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1fwtaRJ0bm8aZdS85InJJmmbnsylp8LrW&export=download' },
  { id: 'MAT-CS205', course_code: 'CS205', title: 'Information Security', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1fKmyetw6hmDLfK0ADpjvj0COhA_qpt8l&export=download' },
  { id: 'MAT-CS206', course_code: 'CS206', title: 'INTRODUCTION TO NETWORK DESIGN AND ANALYSIS', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=10lEgJvKuHVMrvHQI-s54XzfgdNWhvYA6&export=download' },
  { id: 'MAT-CS301', course_code: 'CS301', title: 'Data Structures', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1OLFdH4Ak-8n-EKUZO1PO-itt44LZmDyb&export=download' },
  { id: 'MAT-CS302', course_code: 'CS302', title: 'Digital Logic & Design', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1nmiNFv5GL0-TDanGC85OrXYqiL_5qCyJ&export=download' },
  { id: 'MAT-CS304', course_code: 'CS304', title: 'Object Oriented Programming', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1IAgfmZtJvE5Gv2I874VRu5EB9zjjznBM&export=download' },
  { id: 'MAT-CS311', course_code: 'CS311', title: 'Introduction to Web Services Development', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1bCb4v9KI4YaiCoFm-4yBdXXUvt4rUIsR&export=download' },
  { id: 'MAT-CS312', course_code: 'CS312', title: 'Database Modeling and Design', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1-qRdkwrlfx6WKL12dSXCXoBkX-ZE8Wgy&export=download' },
  { id: 'MAT-CS401', course_code: 'CS401', title: 'Assembly Language Programming', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1g9ceJeoQ2A7OaLu_qrpbm8GAkUv3lF5z&export=download' },
  { id: 'MAT-CS402', course_code: 'CS402', title: 'Theory of Automata', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=13uLj6m2FRl3w2qsM-Uo80JHgyMdJrB47&export=download' },
  { id: 'MAT-CS403', course_code: 'CS403', title: 'Database Management System', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Ry6VkxV87QtYB105r1-pYMBLqQ0Eijlr&export=download' },
  { id: 'MAT-CS405', course_code: 'CS405', title: 'Database Programming using Oracle', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1LPDxLSP6xELqlGH3Y5GCw6LysLQ8YgY_&export=download' },
  { id: 'MAT-CS407', course_code: 'CS407', title: 'Routing and Switching', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1lszqzt7olGbEiZfVOFxIcdPATikSwySj&export=download' },
  { id: 'MAT-CS408', course_code: 'CS408', title: 'HUMAN-COMPUTER INTERACTION', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1xukOVOeAv__83VBGAtxH2tmewnrxe3Fe&export=download' },
  { id: 'MAT-CS411', course_code: 'CS411', title: 'Visual Programming', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1zFWCs_sHL4B3zpBuj3yXO3SPyywHxVvc&export=download' },
  { id: 'MAT-CS431', course_code: 'CS431', title: 'Introduction to Wireless Networks Course', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1liv2zYdRPLxw-sZig0FCJ6BFwqNhWqAH&export=download' },
  { id: 'MAT-CS435', course_code: 'CS435', title: 'Cloud Computing', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1DyMC0dI8kSnFvjDPPqNXwvZRc7K3gQnn&export=download' },
  { id: 'MAT-CS432', course_code: 'CS432', title: 'Booklet of Network Modeling and Simulation', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=15dqZ8exksPEkyftPdd_QbrhPa36kUrAs&export=download' },
  { id: 'MAT-CS501', course_code: 'CS501', title: 'Advance Computer Architecture', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1UiSPn46IONRzYfCg019kQ--rCJw2DfOp&export=download' },
  { id: 'MAT-CS502', course_code: 'CS502', title: 'Fundamentals of Algorithms', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1mfIzk60hjCaCLCTC82h2zXxxsVlmqkbI&export=download' },
  { id: 'MAT-CS504', course_code: 'CS504', title: 'Software Engineering – I', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1lz2RhXQKe3LSyFvEFCook6eSCUQ9PALB&export=download' },
  { id: 'MAT-CS506', course_code: 'CS506', title: 'Web Design and Development', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1zF2TX36Dyv9-shpT7Y8oLd7LvXT4nEUx&export=download' },
  { id: 'MAT-CS507', course_code: 'CS507', title: 'Information System', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1T1VayNnmY-Dd5IPpaWhiiJ9RJk5hzYCQ&export=download' },
  { id: 'MAT-CS508', course_code: 'CS508', title: 'Modern Programming Languages', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1PrbKDZr4BSWeXBXWC0LjsLfeM9YsYark&export=download' },
  { id: 'MAT-CS601', course_code: 'CS601', title: 'Introduction to Database Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1FjXxHkEPjm70w7Q03gJEjrnjN1qtP529&export=download' },
  { id: 'MAT-CS603', course_code: 'CS603', title: 'Software Architecture and Design', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1EmsqKBnizTHwZosyMowOKepmcPsyZ4sg&export=download' },
  { id: 'MAT-CS604', course_code: 'CS604', title: 'Operating System', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1VjsrhBccWDpm8-_iOW3F0zdF3SYCvDI6&export=download' },
  { id: 'MAT-CS605', course_code: 'CS605', title: 'Software Engineering-II', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1va9pmWxyRyPZm5DffdQ7epvYCGz9my1x&export=download' },
  { id: 'MAT-CS606', course_code: 'CS606', title: 'Compiler Construction', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1V4j2Zy2PfFnJWu8ynvdFFnzPzb-oVuMs&export=download' },
  { id: 'MAT-CS607', course_code: 'CS607', title: 'Artificial Intelligence', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=119CvRN1P7bsG6Bw_anwChYXSrW-YFBFt&export=download' },
  { id: 'MAT-CS609', course_code: 'CS609', title: 'System Programming', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=13sSNaL1IIlwYysjRY6eqlg4IWqCbTTuZ&export=download' },
  { id: 'MAT-CS610', course_code: 'CS610', title: 'System Programming', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=10Ri1sutq-sW8bdfo3Dr8YiSfT5aqJ6IM&export=download' },
  { id: 'MAT-CS611', course_code: 'CS611', title: 'Software Quality Engineering', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1L0K_YHydO1HvCmVn1N29TZs5zpMcuS7a&export=download' },
  { id: 'MAT-CS614', course_code: 'CS614', title: 'Data Warehousing', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1-M7n8sktImkVLyM7DlMzq-2cCyoh0J4S&export=download' },
  { id: 'MAT-CS615', course_code: 'CS615', title: 'Software Project Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1TSHnsjROA76bna57XXzykXU2RfkcXbG5&export=download' },
  { id: 'MAT-CS701', course_code: 'CS701', title: 'Theory of Computation', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1j-GmSzaLg5qIxgsSBqfSYpdQVdyDW9Kf&export=download' },
  { id: 'MAT-CS702', course_code: 'CS702', title: 'Advanced Algorithms Analysis and Design', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1aRktmOAtT_qs6MIA8QacjOJjcalyDEvf&export=download' },
  { id: 'MAT-CS704', course_code: 'CS704', title: 'Advance Computer Architecture II', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1k6VcnYUy7dZT1ur0JC2NIZot7ZyWMnpg&export=download' },
  { id: 'MAT-CS711', course_code: 'CS711', title: 'Software Design', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1BNj7gZgWfEobE0XFjUdF1k1PRm7EURET&export=download' },
  { id: 'MAT-MGT101', course_code: 'MGT101', title: 'Basics of Financial Accounting', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ExxgyxyZfkKnLHSuvcW8k5NiFOo00rYK&export=download' },
  { id: 'MAT-MGT201', course_code: 'MGT201', title: 'Financial Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1PvA0aXXUsQTQlD89RIIQiDpFoGt13lXi&export=download' },
  { id: 'MAT-MGT211', course_code: 'MGT211', title: 'Introduction to Business', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Wacrd5AgZml279pm_8ED3JuDVx2QwHaJ&export=download' },
  { id: 'MAT-MGT301', course_code: 'MGT301', title: 'Principal of Marketing', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1NAB2-keTBJQgyP9N6aRYa5J_0KsGcIj8&export=download' },
  { id: 'MAT-MGT404', course_code: 'MGT404', title: 'Introduction to Managerial Accounting', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1b5C9dHH2nDn1tWcKvn_nKFExmmlEqjvr&export=download' },
  { id: 'MAT-MGT411', course_code: 'MGT411', title: 'Money & Banking', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ui2-TvCpGOdxrGFiwAUbybE8kuIJ8RXt&export=download' },
  { id: 'MAT-MGT402', course_code: 'MGT402', title: 'Cost & Management Accounting', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1kjRcJmGQNAAJKs5ctn_eb2QjjMlcOk0U&export=download' },
  { id: 'MAT-MGT501', course_code: 'MGT501', title: 'Human Resource Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=18LnhT4oerRB1I7gklWxt26oRDiTAC680&export=download' },
  { id: 'MAT-MGT502', course_code: 'MGT502', title: 'Organizational Behavior', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1rSjCa1Df99EFQLakqWXz4aCNZPoerqIP&export=download' },
  { id: 'MAT-MGT503', course_code: 'MGT503', title: 'Principles of Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1EPIFHic_rjOsaRRaLrm58T5nU7l8SDYs&export=download' },
  { id: 'MAT-MGT504', course_code: 'MGT504', title: 'Organization Theory and Design', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1H8rmLXi-9u3umWYqFsqBSlOOuCkQxHOm&export=download' },
  { id: 'MAT-MGT510', course_code: 'MGT510', title: 'Total Quality Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=18PlRZPJSLzjbH1f4rOJ4VT0sqW7q3bGq&export=download' },
  { id: 'MAT-MGT520', course_code: 'MGT520', title: 'International Business', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1a9H_bE5bakrjm8b3iyLoMFd6DscQNbYi&export=download' },
  { id: 'MAT-MGT601', course_code: 'MGT601', title: 'SME Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1JsEtC027nD9GjgEJBdSaZzWgzFeH0wqn&export=download' },
  { id: 'MAT-MGT603', course_code: 'MGT603', title: 'Strategic Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Z9yW9Akf5o1uSvskGAApQT8eBBZe25Mh&export=download' },
  { id: 'MAT-MGT604', course_code: 'MGT604', title: 'Management of Financial Institutions', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1xXePvGYsSd6vx3iAtIMdv6S85KBcqKrH&export=download' },
  { id: 'MAT-MGT610', course_code: 'MGT610', title: 'Business Ethics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1KcuSnrnlA5knS9aY3dS7gFxy3-1_ryCy&export=download' },
  { id: 'MAT-MGT611', course_code: 'MGT611', title: 'Business and Labour Laws', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1s5CVvOjGgGHF97a-OBiGWR5KUop7E_wD&export=download' },
  { id: 'MAT-MGT612', course_code: 'MGT612', title: 'Corporate Law', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ykhXJqSQ3JpDSF1fgXs6sdzPrpeVRjy7&export=download' },
  { id: 'MAT-MGT613', course_code: 'MGT613', title: 'Production and Operations Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=10YL_7vSFjtFuoTvA5qvS5Rsv1k_V_tB_&export=download' },
  { id: 'MAT-MGT621', course_code: 'MGT621', title: 'Administrative Law & Accountability', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Oy-CRZHjkXYSeKM5pULTh0kvnZFoAUHr&export=download' },
  { id: 'MAT-ENG001', course_code: 'ENG001', title: 'Elementary English', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1dHJ1F8Q_UQv74S8PgzO_XlnFGvCga8Tv&export=download' },
  { id: 'MAT-ENG101', course_code: 'ENG101', title: 'English Comprehension', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1kHGqJZf7Ct13HwfoSSAr7bqj4PPeqZ3E&export=download' },
  { id: 'MAT-ENG201', course_code: 'ENG201', title: 'Business and Technical English', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1x2y_tkWP94FVccacO1rOiq4s8juTnIFi&export=download' },
  { id: 'MAT-ENG401', course_code: 'ENG401', title: 'Introduction to Literature: Short Story and Poetry', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1s1mFTQMFLZV_JCbaA-wxQeuyQqra0HyN&export=download' },
  { id: 'MAT-ENG501', course_code: 'ENG501', title: 'History of English Language', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1kCAXqfzkNO_PU_DBA4073ihSkL1M6GTj&export=download' },
  { id: 'MAT-ENG502', course_code: 'ENG502', title: 'Introduction to Linguistics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1boIPf4XSE8LexZIa5B79x9YASQOm91ld&export=download' },
  { id: 'MAT-ENG503', course_code: 'ENG503', title: 'Introduction to ELT', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1HVl8MRiYInMjWQ0r5MysbYbuzBacWoiw&export=download' },
  { id: 'MAT-ENG504', course_code: 'ENG504', title: 'Second Language Acquisition', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1vnKUUvLoq_FWqzsR-3wUiypsitzdj0oc&export=download' },
  { id: 'MAT-ENG505', course_code: 'ENG505', title: 'Language Learning Theories', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1mOyhl8e5nIy_pSjdlf2UAirRg6IIZZz7&export=download' },
  { id: 'MAT-ENG506', course_code: 'ENG506', title: 'World Englishes', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1DLvj09VXX857y4wPUs65Wmw8V73c8uUL&export=download' },
  { id: 'MAT-ENG507', course_code: 'ENG507', title: 'Phonetics and Phonology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1rjix2uLWjIF8Bk1RMEaVKX3BSjOPHcrC&export=download' },
  { id: 'MAT-ENG508', course_code: 'ENG508', title: 'Semantics and Pragmatics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1HkzrKfoTR_UP0bYXf9PDfNagcLW6hQ7R&export=download' },
  { id: 'MAT-ENG509', course_code: 'ENG509', title: 'Morphology and Syntax', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=11fl8OA6px_byP8_VAWfdI0jWAHispXZZ&export=download' },
  { id: 'MAT-ENG510', course_code: 'ENG510', title: 'Sociolinguistics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1xUVMSkcNAinPkGfiG2Sz_lVlTqKiRWZs&export=download' },
  { id: 'MAT-ENG511', course_code: 'ENG511', title: 'Psycholinguistics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=14VmuKP-L7N_gGVYUeKI_3jEeWDE2okIy&export=download' },
  { id: 'MAT-ENG512', course_code: 'ENG512', title: 'Bilingualism', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=13VStgKrZRh52rwSDO5Pw_w_IrZ3nnPTw&export=download' },
  { id: 'MAT-ENG513', course_code: 'ENG513', title: 'Language Teaching Methods', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1PXJ1NCOfJqUBedx5n5N63G-pOFhPX0Yz&export=download' },
  { id: 'MAT-ENG514', course_code: 'ENG514', title: 'Teaching Listening and Speaking Skills', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=19BXOEMtcGvntYvYLpZ_Qa68PACJV9B4w&export=download' },
  { id: 'MAT-ENG515', course_code: 'ENG515', title: 'Teaching of Reading and Writing Skills', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1k3Er_yDosWmFQpebA2EqVgTRDoPC0BHD&export=download' },
  { id: 'MAT-ENG516', course_code: 'ENG516', title: 'Teaching of Business Communication', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1xHedDIxV0nm6_J7h2WmJtUU6dhDxsaiD&export=download' },
  { id: 'MAT-ENG517', course_code: 'ENG517', title: 'Computer Assisted Language Learning', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ef-Gh8eFZcXmO0kBnVb75kLVo0WTfyki&export=download' },
  { id: 'MAT-ENG518', course_code: 'ENG518', title: 'Research Methodology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Rqc3XgRf6havrwS02AxQncw0qTaxBvXz&export=download' },
  { id: 'MAT-ENG519', course_code: 'ENG519', title: 'ENG519', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=11Ih8gt6sa5btfWhbke31ooRwr96x8C6l&export=download' },
  { id: 'MAT-ENG521', course_code: 'ENG521', title: 'Language Classroom Management', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Wu_omE-QtvCQA5oz4JzkaX2fAnW_5NAW&export=download' },
  { id: 'MAT-ENG522', course_code: 'ENG522', title: 'Applied Linguistics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1v3Sr8AGwllMRD7OLazz8d-Oxw4sK0qpt&export=download' },
  { id: 'MAT-ENG523', course_code: 'ENG523', title: 'Discourse Analysis', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1jsx5B2kKOniaMgnosC_gHVAw8P-NCxB4&export=download' },
  { id: 'MAT-MTH001', course_code: 'MTH001', title: 'Elementary Mathematics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1mRiVbSr1qydyxKmfTlUJJV1koSILp-7G&export=download' },
  { id: 'MAT-MTH100', course_code: 'MTH100', title: 'General Mathematics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=18rk_fkRSV6TxpuGiJIuFUzDBZsP_7q6u&export=download' },
  { id: 'MAT-MTH101', course_code: 'MTH101', title: 'Calculus And Analytical Geometry', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=17UIesr-ZOn6p28Nbk-DtdLSSPzCdVa8c&export=download' },
  { id: 'MAT-MTH102', course_code: 'MTH102', title: 'Basic Algebra and Trigonometry', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1KNvwop2reZ1C2sxA6neMqZdb8akmT-ac&export=download' },
  { id: 'MAT-MTH201', course_code: 'MTH201', title: 'Multivariable Calculus', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1b6UWHUk2YDO3tLZkSip3VSVcR7hmFDoe&export=download' },
  { id: 'MAT-MTH202', course_code: 'MTH202', title: 'Discrete Mathematics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1oZAYn-AsXiDRkNhYlhMF7ddjDOGAiJ8T&export=download' },
  { id: 'MAT-MTH301', course_code: 'MTH301', title: 'Calculus II', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1kR7eqWxfKzyMt1PU9PlY5HoUZ8OlsXNq&export=download' },
  { id: 'MAT-MTH302', course_code: 'MTH302', title: 'Business Mathematics & Statistics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1pAFM75jm57sNQ96xfK-TUtG9cbam6SPS&export=download' },
  { id: 'MAT-MTH303', course_code: 'MTH303', title: 'Mathematical Method', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ecqSv5zrmCW8jK3eVsAzpy9Jkkgm_oUQ&export=download' },
  { id: 'MAT-MTH401', course_code: 'MTH401', title: 'DIFFERENTIAL EQUATIONS', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Ao6tKuhJH1nXcGGWX6XuELEcg2u9yQPN&export=download' },
  { id: 'MAT-MTH501', course_code: 'MTH501', title: 'Linear Algebra', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1kmsbBHwbdHg2rCKVm5kOgb_IaVbq-nnD&export=download' },
  { id: 'MAT-MTH601', course_code: 'MTH601', title: 'OPERATIONS RESEARCH', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Kv4Quh6fBTkl52jATNphHP-k0l5ZFDpf&export=download' },
  { id: 'MAT-MTH603', course_code: 'MTH603', title: 'Multivariable Calculus', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1r0VHIl_gvLW3qleZHhxJu9wZBRtfZPsw&export=download' },
  { id: 'MAT-MTH621', course_code: 'MTH621', title: 'Real Analysis I', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Tydnsii42jgrsPrfgQirjCSzw4W3uD90&export=download' },
  { id: 'MAT-MTH631', course_code: 'MTH631', title: 'Real Analysis II', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1VTLUlf5PPx4VLeMwFf5hkwbnwzycspm2&export=download' },
  { id: 'MAT-MTH632', course_code: 'MTH632', title: 'COMPLEX VARIABLES AND APPLICATIONS', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1GzPexR0KtNgG31X9blGhLoWW7VDPM5Bp&export=download' },
  { id: 'MAT-MTH633', course_code: 'MTH633', title: 'MTH633', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1qHwLCUWJO3A7TX_l5djd1sdWywieYPyc&export=download' },
  { id: 'MAT-MTH634', course_code: 'MTH634', title: 'General Topology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1CABPQ3lXVKXcWq1MsOWLB1PcHvwSP8Nf&export=download' },
  { id: 'MAT-MTH104', course_code: 'MTH104', title: 'Sets and Logic', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1mhl11oNVLT7fxudRO0tnGnP2oPpKenQG&export=download' },
  { id: 'MAT-MTH622', course_code: 'MTH622', title: 'VECTORS AND CLASSICAL MECHANICS', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1P1F0ChqUmKDet30cw_6yXaqxaTwHMk4X&export=download' },
  { id: 'MAT-MTH641', course_code: 'MTH641', title: 'Introduction to Functional Analysis', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1csTz_JmBZyhB-K327PhwyiYEulpOVa7w&export=download' },
  { id: 'MAT-ECO606', course_code: 'ECO606', title: 'Mathematical Economics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1EQ2Qc8eAXqu_mZ1dMy9HKomKBNYz03a3&export=download' },
  { id: 'MAT-ECO601', course_code: 'ECO601', title: 'Business Econometrics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1yWxdxp_fX4fMUnshZ7DICMWa1QVXxArR&export=download' },
  { id: 'MAT-ECO501', course_code: 'ECO501', title: 'DEVELOPMENT ECONOMICS', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1TZHFb8dyHTmvpO19anVzhizvntJY1sfX&export=download' },
  { id: 'MAT-ECO406', course_code: 'ECO406', title: 'Fundamental of Math Economics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ZdICUB9vJ_-ffylLJc2dlrWplaLYPJ3l&export=download' },
  { id: 'MAT-ECO404', course_code: 'ECO404', title: 'Managerial Economics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1qNTtuhVsXvrLUSb_7jCVcUDCrtJc__O1&export=download' },
  { id: 'MAT-ECO403', course_code: 'ECO403', title: 'Macroeconomics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1bB8IvZ0X-pldn1Vg3xInWA_Y94z6JDMW&export=download' },
  { id: 'MAT-ECO402', course_code: 'ECO402', title: 'Micro Economics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1SMQr6x4AMwjm4P_DvZj43w0BcLsp2591&export=download' },
  { id: 'MAT-BIF501', course_code: 'BIF501', title: 'Introduction to Computational Biology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=14ROFPtL5OawEfyKN4x4IQGCQOZPiYTme&export=download' },
  { id: 'MAT-BIF401', course_code: 'BIF401', title: 'BIOINFORMATICS-I', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1fU4pBmNmEMIhzFiP7gfvCWJMhKuc50T8&export=download' },
  { id: 'MAT-BIF101', course_code: 'BIF101', title: 'Introduction to Bioinformatics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ZtWixpPVrsZMfouZ1x4-9mpf5B9addov&export=download' },
  { id: 'MAT-BIO101', course_code: 'BIO101', title: 'General Biology I', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=14ROFPtL5OawEfyKN4x4IQGCQOZPiYTme&export=download' },
  { id: 'MAT-BIO102', course_code: 'BIO102', title: 'BIO102', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1L52uHCp4HN-y2SPvYlq1uKEiysP2yRF4&export=download' },
  { id: 'MAT-BIO201', course_code: 'BIO201', title: 'Cell Biology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1l7JUl2W-VaJvsp47ioAVhcL5ugZtGLG5&export=download' },
  { id: 'MAT-BIO202', course_code: 'BIO202', title: 'Biochemistry-1', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1duKyfR7uk-xn9KgltIGnhyTRra_nq8wp&export=download' },
  { id: 'MAT-BIO203', course_code: 'BIO203', title: 'Essentials of Genetics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1lLWaEATJEGR75tEJcn6Tqc_I83lXiI_l&export=download' },
  { id: 'MAT-BIO204', course_code: 'BIO204', title: 'Advances in Fermentation Technology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1JXS-9M6udqvWam-i586CRTYZbF2vGUmQ&export=download' },
  { id: 'MAT-BIO301', course_code: 'BIO301', title: 'Essentials of Genetics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1aWciwVNAHzH6r-fRKvQMYh1pfdtYSFE_&export=download' },
  { id: 'MAT-BIO302', course_code: 'BIO302', title: 'BIO302', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1CFr5KnRudfFwy2wr_h6uCODhJlwnKcXl&export=download' },
  { id: 'MAT-BIO303', course_code: 'BIO303', title: 'BIOCHEMISTRY-II', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1rGXdYUAvvMqWEusmxMqFYCUaEh3bXOlw&export=download' },
  { id: 'MAT-BIO401', course_code: 'BIO401', title: 'Introduction to Biostatistics', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1h7AzMTHbc76RpBaLT3_-LkzhYHvIayK-&export=download' },
  { id: 'MAT-BIO503', course_code: 'BIO503', title: 'Physics in Biology and Medicine', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=10gRphBMxsoCNmu-sSt-0cUvbGG_3UmCf&export=download' },
  { id: 'MAT-BIO732', course_code: 'BIO732', title: 'Gene Manipulation and Genetic Engineering', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1xRambl7lJE8bFnceg95Pvltme9IbcxXj&export=download' },
  { id: 'MAT-BT101', course_code: 'BT101', title: 'ECOLOGY, BIODIVERSITY & EVOLUTION', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1z4hMmDvoJbPu7jAbVpItErYZxuQ62gyc&export=download' },
  { id: 'MAT-BT102', course_code: 'BT102', title: 'Microbiology BT', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=11JQpAU2u1rB2VHhNcNt17bJZQMhiFsCK&export=download' },
  { id: 'MAT-BT201', course_code: 'BT201', title: 'Ecology, Biodiversity & Evolution-II', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1TpYFgIbncpMDLWAGygZnjV8Qax8wtbwx&export=download' },
  { id: 'MAT-BT301', course_code: 'BT301', title: 'Introduction to Biotechnology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=18yaLXJdn23CyLlP-VxzM3gOET0g4O-CZ&export=download' },
  { id: 'MAT-BT302', course_code: 'BT302', title: 'Essential Clinical Immunology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1Gk5ueuneZesKM-JQdnwzagC9kRnxbWGr&export=download' },
  { id: 'MAT-BT401', course_code: 'BT401', title: 'GENETIC RESOURCES AND CONSERVATION', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1xRambl7lJE8bFnceg95Pvltme9IbcxXj&export=download' },
  { id: 'MAT-BT403', course_code: 'BT403', title: 'AGRICULTURAL BIOTECHNOLOGY', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1fMNcducGb4_8xwqqIp5xJ-3lKHggI6T7&export=download' },
  { id: 'MAT-BT404', course_code: 'BT404', title: 'Food Biotechnology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=19i5KIXKjN3YDlDZu24laeC6FrzOsyxib&export=download' },
  { id: 'MAT-BT503', course_code: 'BT503', title: 'Environmental Biotechnology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1CjKo8bc-JUeDUd5taVXrMOUPhnIL_WlM&export=download' },
  { id: 'MAT-BT511', course_code: 'BT511', title: 'Laboratory Manual Introduction to Biotechnology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1COJ72PvmamDeo1ftoWKxUAfE6w_B3Bg3&export=download' },
  { id: 'MAT-BT605', course_code: 'BT605', title: 'BOETHICS, BIOSAFETY AND BIOSECURITY', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1eC8gGzfvv8TIaFOZ69dj9cYcCGwXn-E7&export=download' },
  { id: 'MAT-BT733', course_code: 'BT733', title: 'BOETHICS, BIOSAFETY AND BIOSECURITY', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=15L-mFSsm1UPTlTmobg1Pny_Fm0d95_0b&export=download' },
  { id: 'MAT-ZOO101', course_code: 'ZOO101', title: 'BIOLOGICAL TECHNIQUES', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1l6VN4SiapsI2dp2yrx_0U7Iyt6hayaIX&export=download' },
  { id: 'MAT-ZOO302', course_code: 'ZOO302', title: 'Animal Form & Function- II', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1l6VN4SiapsI2dp2yrx_0U7Iyt6hayaIX&export=download' },
  { id: 'MAT-ZOO401', course_code: 'ZOO401', title: 'Introduction to Limnology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1cMQBlpXKJC6Jo_h5mlApkExHArLqQh12&export=download' },
  { id: 'MAT-ZOO404', course_code: 'ZOO404', title: 'GENERAL THEMES IN PHYSIOLOGY', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=10Pe3k_f49vwhqLuOCdE-NsD1aMPAH18x&export=download' },
  { id: 'MAT-ZOO501', course_code: 'ZOO501', title: 'Principles of development in biology', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1QAm_w8DPyPV1rNnGZ7ScY7enOZTt6qcK&export=download' },
  { id: 'MAT-ZOO503', course_code: 'ZOO503', title: 'ZOO503-Zoogeography-and-Paleontolog', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1QBB4CP6HYkETTFlKMN42iHlYl8pDc1wM&export=download' },
  { id: 'MAT-ZOO505', course_code: 'ZOO505', title: 'CELL & MOLECULAR BIOLOGY', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1V4E9IKDqmJcGiI9C4bbxvzIOT_BGBx_q&export=download' },
  { id: 'MAT-ZOO506', course_code: 'ZOO506', title: 'Applied Entomology & Pest Managment', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1ywHa1C70JUk2XsR_HThle-TAcAzg73or&export=download' },
  { id: 'MAT-ZOO507', course_code: 'ZOO507', title: 'GENERAL ECOLOGY', file_type: 'pdf', file_id: 'https://drive.google.com/u/3/uc?id=1zViu15MCRvxBcEmLRCEbQnvSo4FD-3Ky&export=download' },
];

const DEFAULT_PAST_PAPERS = [
  {
    id: 'PP-01',
    course_code: 'CS201',
    department: 'CS',
    title: 'Introduction to Programming',
    links: [
      { title: 'Midterm Past Papers 2023', url: 'https://drive.google.com/file/d/midterm2023' },
      { title: 'Final Term Mega File (Solved)', url: 'https://drive.google.com/file/d/finalterm' },
      { title: 'Moaaz Midterm Papers', url: 'https://drive.google.com/file/d/moaazmid' }
    ],
    current_papers: [
      {
        date: 'August 01, 2025',
        term: 'final',
        content: 'MCQs Topics:\n- Variables and Data Types\n- Pointers vs References\n- Arrays and Strings\n\nSubjective:\n- Write a function to reverse a string.\n- 5 questions related to output: 3 of 5 had errors. In one question, I had to identify the incorrect lines and rewrite the correct code.'
      },
      {
        date: 'July 15, 2025',
        term: 'midterm',
        content: 'MCQs were mostly from Moaaz file.\n\nSubjective:\n- Difference between while and do-while loops (3 Marks)\n- Explain call by value vs call by reference (5 Marks)'
      }
    ]
  },
  {
    id: 'PP-02',
    course_code: 'CS101',
    department: 'CS',
    title: 'Introduction to Computing',
    links: [
      { title: 'Waqar Siddhu Final Term File', url: 'https://drive.google.com/file/d/waqar' }
    ],
    current_papers: [
      {
        date: 'August 04, 2025',
        term: 'final',
        content: 'MCQs Topics:\n- Hardware components\n- Basics of Operating Systems\n- HTML tags\n\nSubjective:\n- What is the difference between RAM and ROM?\n- Write a simple HTML structure.'
      }
    ]
  }
];

const DEFAULT_CAMPAIGNS = [
  { id: 'CMP-01', name: 'Black Friday SaaS Discount', variantA: 'Get 20% Off Annual Plan', variantB: '30-Day Free Trial Unlimited', conversionRate: '6.4%', status: 'Active' },
  { id: 'CMP-02', name: 'VU Student Special Promo', variantA: 'Free Past Papers Access', variantB: 'Instant LMS Quiz Masterclass', conversionRate: '8.2%', status: 'Active' },
];

const DEFAULT_USERS = [
  { id: 'USR-001', name: 'Admin Operations', email: 'admin@stitchlogic.com', role: 'Admin', status: 'Active', joined: '2025-01-15' },
  { id: 'USR-002', name: 'Virtual University Student', email: 'student@example.com', role: 'Student', status: 'Active', joined: '2025-02-01' },
  { id: 'USR-003', name: 'Guest Developer', email: 'dev@example.com', role: 'User', status: 'Active', joined: '2025-03-10' },
];

const DEFAULT_LOGS = [
  { id: 'LOG-891', timestamp: '10:42:15', event: 'CACHE_FLUSH_COMPLETED', status: 'SUCCESS', latency: '12ms' },
  { id: 'LOG-892', timestamp: '10:43:02', event: 'CART_GUEST_SESSION_MERGE', status: 'SUCCESS', latency: '24ms' },
  { id: 'LOG-893', timestamp: '10:44:20', event: 'VU_HANDOUTS_DOWNLOADED', status: 'SUCCESS', latency: '18ms' },
];

// Helper functions for safe local storage persistence
function getStoredData<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setStoredData<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage quota exceeded or disabled', e);
  }
}

// E-Commerce Database API
export async function dbGetProducts() {
  return getStoredData(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
}

export async function dbSaveProduct(product: any) {
  const products = await dbGetProducts();
  const index = products.findIndex((p: any) => p.id === product.id);
  let updated;
  if (index >= 0) {
    updated = [...products];
    updated[index] = product;
  } else {
    updated = [product, ...products];
  }
  setStoredData(STORAGE_KEYS.PRODUCTS, updated);
  return updated;
}

export async function dbDeleteProduct(id: string) {
  const products = await dbGetProducts();
  const updated = products.filter((p: any) => p.id !== id);
  setStoredData(STORAGE_KEYS.PRODUCTS, updated);
  return updated;
}

// LMS Education Database API
export async function dbGetCourses() {
  return getStoredData(STORAGE_KEYS.COURSES, DEFAULT_COURSES);
}

export async function dbSaveCourse(course: any) {
  const courses = await dbGetCourses();
  const index = courses.findIndex((c: any) => c.id === course.id);
  let updated;
  if (index >= 0) {
    updated = [...courses];
    updated[index] = course;
  } else {
    updated = [course, ...courses];
  }
  setStoredData(STORAGE_KEYS.COURSES, updated);
  return updated;
}

// Study Materials API
export async function dbGetMaterials() {
  return getStoredData(STORAGE_KEYS.MATERIALS, DEFAULT_MATERIALS);
}

export async function dbSaveMaterial(material: any) {
  const materials = await dbGetMaterials();
  const index = materials.findIndex((m: any) => m.id === material.id);
  let updated;
  if (index >= 0) {
    updated = [...materials];
    updated[index] = material;
  } else {
    const newMat = { ...material, id: material.id || `MAT-${Date.now()}` };
    updated = [newMat, ...materials];
  }
  setStoredData(STORAGE_KEYS.MATERIALS, updated);
  return updated;
}

export async function dbDeleteMaterial(id: string) {
  const materials = await dbGetMaterials();
  const updated = materials.filter((m: any) => m.id !== id);
  setStoredData(STORAGE_KEYS.MATERIALS, updated);
  return updated;
}

// Past Papers API
export async function dbGetPastPapers() {
  const stored = getStoredData(STORAGE_KEYS.PAST_PAPERS, DEFAULT_PAST_PAPERS);
  
  // Dynamically merge the parsed current papers text submissions
  const merged = [...stored];
  for (const [courseCode, currentPapers] of Object.entries(currentPapersData)) {
    const existing = merged.find((p: any) => p.course_code === courseCode);
    if (existing) {
      existing.current_papers = currentPapers;
    } else {
      merged.push({
        id: `PP-DYN-${courseCode}`,
        course_code: courseCode,
        title: `Virtual University ${courseCode} Past Papers`,
        description: `Download solved past papers and current submissions for ${courseCode}.`,
        tags: ["Final Term", "Midterm"],
        links: [
          { title: `${courseCode} Midterm Solved`, url: "#", type: "pdf", size: "2 MB" },
          { title: `${courseCode} Final Term Mega File`, url: "#", type: "pdf", size: "5 MB" }
        ],
        current_papers: currentPapers
      });
    }
  }
  
  return merged;
}

export async function dbSavePastPaper(pastPaper: any) {
  const papers = await dbGetPastPapers();
  const index = papers.findIndex((p: any) => p.id === pastPaper.id);
  let updated;
  if (index >= 0) {
    updated = [...papers];
    updated[index] = pastPaper;
  } else {
    const newPP = { ...pastPaper, id: pastPaper.id || `PP-${Date.now()}` };
    updated = [newPP, ...papers];
  }
  setStoredData(STORAGE_KEYS.PAST_PAPERS, updated);
  return updated;
}

export async function dbDeletePastPaper(id: string) {
  const papers = await dbGetPastPapers();
  const updated = papers.filter((p: any) => p.id !== id);
  setStoredData(STORAGE_KEYS.PAST_PAPERS, updated);
  return updated;
}

// Campaigns API
export async function dbGetCampaigns() {
  return getStoredData(STORAGE_KEYS.CAMPAIGNS, DEFAULT_CAMPAIGNS);
}

export async function dbSaveCampaign(campaign: any) {
  const campaigns = await dbGetCampaigns();
  const index = campaigns.findIndex((c: any) => c.id === campaign.id);
  let updated;
  if (index >= 0) {
    updated = [...campaigns];
    updated[index] = campaign;
  } else {
    updated = [campaign, ...campaigns];
  }
  setStoredData(STORAGE_KEYS.CAMPAIGNS, updated);
  return updated;
}

// Users API
export async function dbGetUsers() {
  return getStoredData(STORAGE_KEYS.USERS, DEFAULT_USERS);
}

export async function dbSaveUser(user: any) {
  const users = await dbGetUsers();
  const index = users.findIndex((u: any) => u.id === user.id);
  let updated;
  if (index >= 0) {
    updated = [...users];
    updated[index] = user;
  } else {
    const newUser = { ...user, id: user.id || `USR-${Math.floor(100 + Math.random() * 900)}` };
    updated = [newUser, ...users];
  }
  setStoredData(STORAGE_KEYS.USERS, updated);
  return updated;
}

export async function dbDeleteUser(id: string) {
  const users = await dbGetUsers();
  const updated = users.filter((u: any) => u.id !== id);
  setStoredData(STORAGE_KEYS.USERS, updated);
  return updated;
}

// Telemetry Logs & System Operations
export async function dbGetLogs() {
  return getStoredData(STORAGE_KEYS.LOGS, DEFAULT_LOGS);
}

export async function dbClearLogs() {
  setStoredData(STORAGE_KEYS.LOGS, []);
  return [];
}

export async function dbFlushCache() {
  const newLog = {
    id: `LOG-${Date.now().toString().slice(-3)}`,
    timestamp: new Date().toLocaleTimeString(),
    event: 'CACHE_FLUSHED_BY_ADMIN',
    status: 'SUCCESS',
    latency: `${Math.floor(5 + Math.random() * 10)}ms`
  };
  const logs = await dbGetLogs();
  const updated = [newLog, ...logs];
  setStoredData(STORAGE_KEYS.LOGS, updated);
  return updated;
}

export async function dbGetQuizQuestions(courseCode?: string) {
  const allQuizzes = getStoredData(STORAGE_KEYS.QUIZZES, DEFAULT_QUIZZES);
  if (courseCode) {
    return allQuizzes.filter((q: any) => q.courseCode === courseCode);
  }
  return allQuizzes;
}

export async function dbSaveQuizQuestions(data: any) {
  const quizzes = await dbGetQuizQuestions();
  let updated;
  if (Array.isArray(data)) {
    // Bulk insert
    updated = [...data, ...quizzes];
  } else {
    // Single insert/update
    const index = quizzes.findIndex((q: any) => q.id === data.id);
    if (index >= 0) {
      updated = [...quizzes];
      updated[index] = data;
    } else {
      updated = [data, ...quizzes];
    }
  }
  setStoredData(STORAGE_KEYS.QUIZZES, updated);
  return updated;
}

export async function dbDeleteQuizQuestion(id: string) {
  const quizzes = await dbGetQuizQuestions();
  const updated = quizzes.filter((q: any) => q.id !== id);
  setStoredData(STORAGE_KEYS.QUIZZES, updated);
  return updated;
}

export async function dbGetOrders() { return []; }
export async function dbUpdateOrderStatus(id?: string, status?: string) { return []; }
export async function dbAddLog(event?: any, status?: any, latency?: any) { return []; }
