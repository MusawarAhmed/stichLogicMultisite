'use client';
import currentPapersData from './current_papers.json';

// Dynamic Database & Storage Pipeline for Stitch Logic Admin & LMS Engine

const STORAGE_KEYS = {
  PRODUCTS: 'stitch_db_products_v3',
  COURSES: 'stitch_db_courses',
  MATERIALS: 'stitch_db_materials_v2',
  CAMPAIGNS: 'stitch_db_campaigns',
  USERS: 'stitch_db_users',
  LOGS: 'stitch_db_logs',
  QUIZZES: 'stitch_db_quizzes',
  PAST_PAPERS: 'stitch_db_past_papers',
  CART: 'stitch_db_cart_v2',
  WISHLIST: 'stitch_db_wishlist_v2',
  ORDERS: 'stitch_db_orders_v2',
};

const DEFAULT_QUIZZES = [
  { id: 'Q-CS001-1', courseCode: 'CS001', question: 'There are three types of data found in a spreadsheet.', options: ['data, words, numbers', 'equations, data, numbers', 'words, numbers, labels', 'numbers, formulas, labels'], correct: 3 },
  { id: 'Q-CS001-2', courseCode: 'CS001', question: 'A constant is another name for this type of data:', options: ['number', 'equation', 'formula', 'description'], correct: 0 },
  { id: 'Q-CS001-3', courseCode: 'CS001', question: 'Which is an absolute address?', options: ['$C$4', '10700 - 105 Ave.', 'C4', 'None of these'], correct: 0 },
  { id: 'Q-CS001-4', courseCode: 'CS001', question: 'What program do you use to create a spreadsheet?', options: ['Word', 'Excel', 'Access', 'PowerPoint'], correct: 1 },
  { id: 'Q-CS001-5', courseCode: 'CS001', question: 'Which button on the standard toolbar gives you quick access to the Sum, Average, Count, Min, and Max functions?', options: ['AutoSum', 'Insert Function', 'AutoFill', 'None of these'], correct: 0 },
];

// Initial Seed Data
export interface Product {
  id: string;
  name: string;
  tagline?: string;
  category: string;
  price: number;
  comparePrice?: number;
  stock: number;
  sku: string;
  status: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  images: string[];
  description: string;
  features?: string[];
  specs?: Record<string, string>;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  comparePrice?: number;
  image: string;
  category: string;
  quantity: number;
}

// Initial Seed Data - High Performance Modern E-Commerce Catalog
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'PROD-101',
    name: 'Quantum Core Processor v2',
    tagline: 'Superconducting 64-Qubit Architecture for Enterprise Edge Computing',
    category: 'Processors',
    price: 899.00,
    comparePrice: 1049.00,
    stock: 45,
    sku: 'QCP-V2-01',
    status: 'In Stock',
    rating: 4.9,
    reviewsCount: 128,
    badge: 'BESTSELLER',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'Engineered for uncompromising computational power, the Quantum Core Processor v2 delivers quantum-simulated parallelism directly to your compute cluster. Manufactured on an ultra-dense 3nm hybrid substrate with cryogenic-grade thermal dissipation.',
    features: [
      'Sub-picosecond instruction pipelines',
      'Integrated Neural Tensor Acceleration Matrix',
      'Hardware-level zero-trust cryptographic coprocessor',
      'Compatible with Stitch Quantum Rack-Mount chassis'
    ],
    specs: {
      'Architecture': '64-Qubit Hybrid RISC-V',
      'Process Node': '3nm Monolithic FinFET',
      'Thermal Design Power': '65W TDP',
      'Interface': 'PCIe 5.0 x16 / CXL 2.0',
      'Cache': '128MB High-Bandwidth L3'
    }
  },
  {
    id: 'PROD-102',
    name: 'Neural Fabric Interface Kit',
    tagline: 'Direct Neural Telemetry & Cognitive Biofeedback Array',
    category: 'Wearables',
    price: 1249.50,
    comparePrice: 1499.00,
    stock: 12,
    sku: 'NFI-KIT-02',
    status: 'In Stock',
    rating: 4.8,
    reviewsCount: 64,
    badge: 'NEW',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'A featherweight carbon-mesh headband equipped with 128 non-invasive micro-sensors. Delivers real-time cognitive workload telemetry, focus optimization, and sub-millisecond EEG biofeedback for neuro-developers and researchers.',
    features: [
      '128 ultra-conductive dry micro-electrodes',
      'Medical-grade 24-bit ADC resolution',
      'Zero-latency 2.4GHz RF and Bluetooth LE 5.4',
      'Ergonomic memory-titanium adjustable band'
    ],
    specs: {
      'Sensors': '128-channel dry electrode array',
      'Sample Rate': '2000 samples/sec per channel',
      'Battery Life': '28 Continuous Hours',
      'Weight': '118 grams',
      'App Support': 'macOS, Windows, iOS, Stitch OS'
    }
  },
  {
    id: 'PROD-103',
    name: 'Edge Gateway Telemetry Node',
    tagline: 'Industrial IoT Router with Real-Time Cryptographic Tunneling',
    category: 'Networking',
    price: 450.00,
    comparePrice: 499.00,
    stock: 0,
    sku: 'EGT-NODE-03',
    status: 'Out of Stock',
    rating: 4.6,
    reviewsCount: 42,
    badge: 'POPULAR',
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'Hardened edge telemetry router built for harsh industrial environments and edge data collection. Features automated multi-homed WAN failover and wire-speed WireGuard encryption.',
    features: [
      'Dual redundant 10Gbps SFP+ ports',
      'Fanless passive aluminum heat-dissipation casing',
      'Tamper-evident TPM 2.0 cryptographic vault',
      'Full API telemetry control via Stitch Admin'
    ],
    specs: {
      'Throughput': '19.8 Gbps wire-speed routing',
      'Operating Temp': '-40C to +85C',
      'Power Input': 'Dual redundant PoE+ or 12-48V DC',
      'Enclosure': 'IP67 Ruggedized Milled Aluminum'
    }
  },
  {
    id: 'PROD-104',
    name: 'Stitch Cybernetics Mod v4',
    tagline: 'Modular Bionic Actuator with Dynamic Load Balancing',
    category: 'Cybernetics',
    price: 2100.00,
    comparePrice: 2450.00,
    stock: 8,
    sku: 'SCM-MOD-04',
    status: 'Low Stock',
    rating: 5.0,
    reviewsCount: 19,
    badge: 'LIMITED',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'High-torque brushless servo modification engineered for robotics prototyping and precision kinetic rigs. Features closed-loop optical encoders and custom field-oriented control.',
    features: [
      'Aerospace grade titanium-alloy planetary gears',
      'Integrated torque & thermal strain gauges',
      'CAN-FD and RS-485 daisy-chain interfaces',
      'Programmable via Python, Rust, and Stitch SDK'
    ],
    specs: {
      'Peak Torque': '380 Nm burst / 190 Nm continuous',
      'Encoder Resolution': '19-bit absolute magnetic encoder',
      'Weight': '680g',
      'Supply Voltage': '48V - 60V DC'
    }
  },
  {
    id: 'PROD-105',
    name: 'AeroVibe Spatial Audio Headset',
    tagline: 'Planar Magnetic Precision Sound with Zero-Lag RF Link',
    category: 'Audio',
    price: 349.00,
    comparePrice: 399.00,
    stock: 32,
    sku: 'AV-SP-05',
    status: 'In Stock',
    rating: 4.9,
    reviewsCount: 95,
    badge: 'HOT',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'Reference-grade wireless audio headset featuring custom 50mm planar magnetic transducers. Delivers crystal clear spatial staging, deep sub-bass reproduction, and studio accuracy.',
    features: [
      '50mm Planar Magnetic driver diaphragms',
      'Hybrid Active Noise Cancellation with transparency pass-through',
      'Lossless 2.4GHz ultra-low latency wireless dongle included',
      'Plush cooling-gel memory foam ear cushions'
    ],
    specs: {
      'Frequency Response': '5Hz - 45,000Hz',
      'Battery Life': '55 Hours (ANC off) / 40 Hours (ANC on)',
      'Charging': 'USB-C Fast Charge (10 min = 6 hrs playback)',
      'Connectivity': '2.4GHz RF, Bluetooth 5.4, 3.5mm analog'
    }
  },
  {
    id: 'PROD-106',
    name: 'Apex Pro Magnetic Keydeck',
    tagline: 'Hall-Effect Magnetic Switches with Rapid Trigger Tech',
    category: 'Peripherals',
    price: 229.00,
    comparePrice: 279.00,
    stock: 24,
    sku: 'APEX-KB-06',
    status: 'In Stock',
    rating: 4.7,
    reviewsCount: 78,
    badge: 'SALE',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'Solid CNC anodized aluminum frame equipped with magnetic hall effect switches. Customize actuation distance on every individual key from 0.1mm to 4.0mm with 8000Hz hyper-polling.',
    features: [
      'Rapid Trigger technology for instant key reset',
      'Gasket-mounted acoustic dampening with poron foam',
      'PBT double-shot shine-through keycaps',
      'Detachable braided USB-C cable'
    ],
    specs: {
      'Polling Rate': '8,000 Hz True Hardware Polling',
      'Actuation Point': '0.1mm - 4.0mm adjustable per-key',
      'Chassis': '6063 Anodized CNC Aircraft Aluminum',
      'Weight': '1.35 kg'
    }
  },
  {
    id: 'PROD-107',
    name: 'HoloVision OLED Smart Optics',
    tagline: 'Micro-OLED Augmented Heads-Up Display Glasses',
    category: 'Wearables',
    price: 799.00,
    comparePrice: 899.00,
    stock: 15,
    sku: 'HVIS-07',
    status: 'In Stock',
    rating: 4.8,
    reviewsCount: 53,
    badge: 'TRENDING',
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'Featherlight smart eyewear projecting an expansive virtual 120-inch micro-OLED display in full color. Experience immersive coding workspaces, telemetry monitoring, and hands-free AR.',
    features: [
      'Dual Sony 0.71-inch Micro-OLED displays at 1080p per eye',
      'Precision optical waveguides with 90% optical transparency',
      'Built-in stereo directional open-ear micro-speakers',
      'Electrochromic tint dimming glass button'
    ],
    specs: {
      'Perceived Size': '120-inch virtual canvas at 3 meters',
      'Brightness': 'Up to 1800 nits peak',
      'Weight': '76 grams',
      'Compatibility': 'USB-C DisplayPort Alt Mode (Mac, Windows, Android)'
    }
  },
  {
    id: 'PROD-108',
    name: 'ChronoPulse Titanium Smartwatch',
    tagline: 'Sapphire Crystal Biometric Health & Telemetry Companion',
    category: 'Wearables',
    price: 499.00,
    comparePrice: 599.00,
    stock: 18,
    sku: 'CHRONO-08',
    status: 'In Stock',
    rating: 4.9,
    reviewsCount: 110,
    badge: 'TOP RATED',
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80'
    ],
    description: 'Forged from Grade 5 aerospace titanium with sapphire crystal lens. Tracks continuous multi-wavelength photoplethysmography, ECG rhythms, blood oxygenation, and sleep architecture.',
    features: [
      'Always-on 1.4-inch LTPO AMOLED display (60Hz)',
      '10 ATM 100-meter waterproof rating with diving mode',
      'Dual-frequency GNSS GPS with offline topographic mapping',
      '14 days standard battery life on a single inductive charge'
    ],
    specs: {
      'Case Diameter': '46mm Grade 5 Titanium',
      'Glass': 'Sapphire Crystal scratch-proof glass',
      'Water Resistance': '10 ATM (100 meters / 330 ft)',
      'Battery Reserve': '14 days typical / 48 hours continuous GPS'
    }
  }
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
      { title: 'Moaaz Midterm Papers', url: 'https://drive.google.com/file/d/moaazmid' },
      { title: 'CS201 Link 1', url: 'https://drive.usercontent.google.com/u/0/uc?id=1VYLe0a_YzRwdrslL8RYbYWVSiyYU0fOj&export=download' },
      { title: 'CS201 Link 2', url: 'https://drive.usercontent.google.com/u/0/uc?id=1bx9iP1qFF4ryyIJUcjTL7nRp0GsCQLTU&export=download' },
      { title: 'CS201 Link 3', url: 'https://drive.usercontent.google.com/u/0/uc?id=1sZxwc3ojD7jSmNKnjmV0pxypUpg-YQR6&export=download' },
      { title: 'CS201 Link 4', url: 'https://drive.usercontent.google.com/u/0/uc?id=1TRhTnxLVGJM3eTjpSlcjOzzYENSnWJx5&export=download' },
      { title: 'CS201 Link 5', url: 'https://drive.usercontent.google.com/u/0/uc?id=1znL3rCwqp1xEqS7lttxykt8aOcWmcNcv&export=download' },
      { title: 'CS201 Link 6', url: 'https://drive.usercontent.google.com/u/0/uc?id=12p8BWoDsCH35Y7DSkT4DfX-yrrwCzd_S&export=download' },
      { title: 'CS201 Link 7', url: 'https://drive.usercontent.google.com/u/0/uc?id=1pLwUV-Xftv9IizOn_lrlJNO6a1iWRcbU&export=download' },
      { title: 'CS201 Link 8', url: 'https://drive.usercontent.google.com/u/0/uc?id=1QrIfrIzQhqAGVmIIbX50zFEDIVKrH8w5&export=download' },
      { title: 'CS201 Link 9', url: 'https://drive.usercontent.google.com/u/0/uc?id=1QdNpYLH84KFdJEQxKRSDLRf3wMpXxVEt&export=download' },
      { title: 'CS201 Link 10', url: 'https://drive.usercontent.google.com/u/0/uc?id=1N63en1XpOA8gLes4ivhkRejX3_HxfiNo&export=download' },
      { title: 'CS201 Link 11', url: 'https://drive.usercontent.google.com/u/0/uc?id=10qaU6pNSmillJmmG7a1o4Eb5EKtxRck_&export=download' },
      { title: 'CS201 Link 12', url: 'https://drive.usercontent.google.com/u/0/uc?id=1xrAMQ6ffZ9jFh-lhkH6edaqh9SjzdkYR&export=download' },
      { title: 'CS201 Link 13', url: 'https://drive.usercontent.google.com/u/0/uc?id=1WO0O3k3kTEt7xb9n5cqqg98mvjV3sKXd&export=download' },
      { title: 'CS201 Link 14', url: 'https://drive.usercontent.google.com/u/0/uc?id=16s-u37kzFSDrBhuoKu5W9IhEHj6IyS9d&export=download' },
      { title: 'CS201 Link 15', url: 'https://drive.usercontent.google.com/u/0/uc?id=15ZOlttwYs0-UVXefyLu_tJSqu961pE-k&export=download' },
      { title: 'CS201 Link 16', url: 'https://drive.usercontent.google.com/u/0/uc?id=1Axzd3I0oCBXiykHZt7f_T3DXyQLQ7_vq&export=download' },
      { title: 'CS201 Link 17', url: 'https://drive.usercontent.google.com/u/0/uc?id=12Xptult4kDhFpLYQO5nTvZgHraK11JE1&export=download' },
      { title: 'CS201 Link 18', url: 'https://drive.usercontent.google.com/u/0/uc?id=1vVYiVdt141JEoTLTn25BBkXhvnkOzv1O&export=download' },
      { title: 'CS201 Link 19', url: 'https://drive.usercontent.google.com/u/0/uc?id=17J-s76tncO4rXOW4_ECoZiGSzHTnOLxq&export=download' },
      { title: 'CS201 Link 20', url: 'https://drive.usercontent.google.com/u/0/uc?id=1nPu_1rdU_kdsH0yws4UpSTyvXmFf0WOW&export=download' },
      { title: 'CS201 Link 21', url: 'https://drive.usercontent.google.com/u/0/uc?id=11vO6J8Ct5JKfOt3q2cAwV0LKZOB8TnTd&export=download' },
      { title: 'CS201 Link 22', url: 'https://drive.usercontent.google.com/u/0/uc?id=1hGBFMrFh7e9OozH2ozxhC3PtGWEpFe-7&export=download' },
      { title: 'CS201 Link 23', url: 'https://drive.usercontent.google.com/u/0/uc?id=1Gtma19wcU_UROSPIzLdbRuJsEY93PbX8&export=download' },
      { title: 'CS201 Link 24', url: 'https://drive.usercontent.google.com/u/0/uc?id=1k-KUNQ2ukzGXzS_p4k1v3B5FvXLO3XE4&export=download' },
      { title: 'CS201 Link 25', url: 'https://drive.usercontent.google.com/u/0/uc?id=19FEeUHZEaToQOvIP0djQpcNezEGKr9ji&export=download' },
      { title: 'CS201 Link 26', url: 'https://drive.usercontent.google.com/u/0/uc?id=1M7w5rgXXhoeaqB2sY3ZNlCOl9Y570HgO&export=download' },
      { title: 'CS201 Link 27', url: 'https://drive.usercontent.google.com/u/0/uc?id=1K-EMfGatG5NJOgcAylrwM__GCdkM-nAT&export=download' },
      { title: 'CS201 Link 28', url: 'https://drive.usercontent.google.com/u/0/uc?id=1gB1ft16YO5X9otYUTqGqyCQg5Ufqq2mk&export=download' },
      { title: 'CS201 Link 29', url: 'https://drive.usercontent.google.com/u/0/uc?id=1JnhJLC51B-IQPeeKEE3Fy7C4P6aJ5TGB&export=download' },
      { title: 'CS201 Link 30', url: 'https://drive.usercontent.google.com/u/0/uc?id=1zFdLS3yf64mNMKd-C-eipLiJILV4P7Q7&export=download' },
      { title: 'CS201 Link 31', url: 'https://drive.usercontent.google.com/u/0/uc?id=1IkhgkIeAYPqv-oDMsbyE6ayrnPMGxXuC&export=download' },
      { title: 'CS201 Link 32', url: 'https://drive.usercontent.google.com/u/0/uc?id=1lMG7chvZCxq_dv6XOVG9HbrsP4y_8J0N&export=download' },
      { title: 'CS201 Link 33', url: 'https://drive.usercontent.google.com/u/0/uc?id=1mVGYIqXNIDJ665bXwrW1CN_0E308m_w8&export=download' },
      { title: 'CS201 Link 34', url: 'https://drive.usercontent.google.com/u/0/uc?id=1kcvbPaPRmxvdSXBtIWdoIV0390NJ-zGm&export=download' },
      { title: 'CS201 Link 35', url: 'https://drive.usercontent.google.com/u/0/uc?id=1Z4u4lY-aKXm4Yj09O1fU7bfrlWjfGhH1&export=download' },
      { title: 'CS201 Link 36', url: 'https://drive.usercontent.google.com/u/0/uc?id=19bWWPqVR9mPwjlHRFrWNVaXo1Z783aMR&export=download' },
      { title: 'CS201 Link 37', url: 'https://drive.usercontent.google.com/u/0/uc?id=12imwIgJ4Qy8Lo3l-oaq0236e1ewIBWxr&export=download' },
      { title: 'CS201 Link 38', url: 'https://drive.usercontent.google.com/u/0/uc?id=1ujvZT2iuLpvG_9XJVHrwW5DjZl6xDWSk&export=download' },
      { title: 'CS201 Link 39', url: 'https://drive.google.com/open?id=1_49N3x1Je9wx0u3ylrJ4otiMZC1VMnhU&usp=drive_copy' },
      { title: 'CS201 Link 40', url: 'https://drive.google.com/open?id=1gZ9S56xDC68rshGu-cbK4RBYlKpCprNh&usp=drive_copy' },
      { title: 'CS201 Link 41', url: 'https://drive.google.com/open?id=1YVDPIr9yD_P9ghH_nZJdiVYBhDfkwj0f&usp=drive_copy' },
      { title: 'CS201 Link 42', url: 'https://drive.google.com/open?id=17Yn7dmpQbiw0UEjHXUTWEeWE7C4knRbq&usp=drive_copy' },
      { title: 'CS201 Link 43', url: 'https://drive.google.com/open?id=1fEjoJ9no89wKaK9w8116nqeZf8t8JBCE&usp=drive_copy' },
      { title: 'CS201 Link 44', url: 'https://drive.google.com/open?id=1sGt671-Jk6ZN7AXhpoOLjhiEu3JGuXgK&usp=drive_copy' },
      { title: 'CS201 Link 45', url: 'https://drive.google.com/open?id=1Oexjrr9rhxZ3gUUJ2JJFAA_LWXOnDZgs&usp=drive_copy' },
      { title: 'CS201 Link 46', url: 'https://drive.google.com/open?id=1t1r6MY-zkDa_F1CpItJ79NuDRPiA5rp7&usp=drive_copy' },
      { title: 'CS201 Link 47', url: 'https://drive.google.com/open?id=1wConVG9n--VF1xdkFaoiX_hlXA3LlXOT&usp=drive_copy' },
      { title: 'CS201 Link 48', url: 'https://drive.google.com/open?id=1S9Iy6zmZJGiF5-53480pDvSVM6WgxCsB&usp=drive_copy' },
      { title: 'CS201 Link 49', url: 'https://drive.google.com/open?id=1hgomF2UaEH5vtr7_KQojdL0UCx68_UAE&usp=drive_copy' },
      { title: 'CS201 Link 50', url: 'https://drive.google.com/open?id=1Dahl3JZJ7gYhqTW-Z2AQ9MrB-_O7m2x6&usp=drive_copy' },
      { title: 'CS201 Link 51', url: 'https://drive.google.com/open?id=1ymoK4tI70A-qkOaqIfN8DP_X90_4rsRv&usp=drive_copy' },
      { title: 'CS201 Link 52', url: 'https://drive.google.com/open?id=1M5N2ABSdZmXS0woLODzYMH1-W6oWgolv&usp=drive_copy' },
      { title: 'CS201 Link 53', url: 'https://drive.google.com/open?id=1-kNZ6JofPZ0hD2IXdHZdJL_tlpK8ZzjD&usp=drive_copy' },
      { title: 'CS201 Link 54', url: 'https://drive.google.com/open?id=1DwRnus48VjXckufLPVDYGSCjcjDA2H3H&usp=drive_copy' },
      { title: 'CS201 Link 55', url: 'https://drive.google.com/open?id=1u_zZ-4TrtVOYtG-olnGEWHvezeuyo7Ng&usp=drive_copy' },
      { title: 'CS201 Link 56', url: 'https://drive.google.com/open?id=1HZsf8HclfUTqv19YcsIlOPW6h5oSfj8z&usp=drive_copy' },
      { title: 'CS201 Link 57', url: 'https://drive.google.com/open?id=1ZPEk_RCc2aqkjTF7k0J46QntoYo6HK0Y&usp=drive_copy' },
      { title: 'CS201 Link 58', url: 'https://drive.google.com/open?id=1TFcxS2bhy-oMb-OKyHxTd6vlPpp8Hkat&usp=drive_copy' },
      { title: 'CS201 Link 59', url: 'https://drive.google.com/open?id=1FxJdG4QMIZEXYtpl7-RaKSLf1dtB5CyP&usp=drive_copy' },
      { title: 'CS201 Link 60', url: 'https://drive.google.com/open?id=1D5UFStFVcyfqE2uexOfJm5EABUJcjQdi&usp=drive_copy' },
      { title: 'CS201 Link 61', url: 'https://drive.google.com/open?id=1fBObE1ZrWtKJIhKw-KqrZeTOirg6-QXG&usp=drive_copy' },
      { title: 'CS201 Link 62', url: 'https://drive.google.com/open?id=1CaVtHiwSolQwKsvGWpA1pekvCzDw4Mfh&usp=drive_copy' },
      { title: 'CS201 Link 63', url: 'https://drive.google.com/open?id=1fOx2NuDiGsGkFtNEcQKg4z7KtwflTNSc&usp=drive_copy' },
      { title: 'CS201 Link 64', url: 'https://drive.google.com/open?id=14jcNTyuvZ6xRkHAvPUR5cXhloaY3IK9b&usp=drive_copy' },
      { title: 'CS201 Link 65', url: 'https://drive.google.com/open?id=1gYvvM3TzDBY6T8QkcLq1MqE5jyWQklRh&usp=drive_copy' },
      { title: 'CS201 Link 66', url: 'https://drive.google.com/open?id=1Y9CxUrqve-i1A2thJ1CWsJa1MbK5mVKG&usp=drive_copy' },
      { title: 'CS201 Link 67', url: 'https://drive.google.com/open?id=1roZ13d0uNQNqOv16ox4l7G9yiPXzh-sm&usp=drive_copy' },
      { title: 'CS201 Link 68', url: 'https://drive.google.com/open?id=15ufpPY1cy28JVGp7Eh99150dP-LQmhou&usp=drive_copy' },
      { title: 'CS201 Link 69', url: 'https://drive.google.com/open?id=1fizbJfgmvQG5SSkr7qVMgRXuzLwnYOgr&usp=drive_copy' },
      { title: 'CS201 Link 70', url: 'https://drive.google.com/open?id=1kEFEs9WF66DRQIYjKIwdAJUCWsVYCpu2&usp=drive_copy' },
      { title: 'CS201 Link 71', url: 'https://drive.google.com/open?id=1XEhVSlMsgvgC3PrWQSLzfZmDZEbgKkcR&usp=drive_copy' },
      { title: 'CS201 Link 72', url: 'https://drive.google.com/open?id=1yqB2o9rNDFPt2YLIWYagv7Vmjak29bG5&usp=drive_copy' },
      { title: 'CS201 Link 73', url: 'https://drive.google.com/open?id=13dQNWWidgIHAgG9oCZVm0leR4a2uuPO_&usp=drive_copy' },
      { title: 'CS201 Link 74', url: 'https://drive.google.com/open?id=1yZiddibom8287DZ0ON6Ma1vPQWJFgo_n&usp=drive_copy' },
      { title: 'CS201 Link 75', url: 'https://drive.google.com/open?id=1DAs7DyFZDrs53wJuphu5h1a53er1feGy&usp=drive_copy' },
      { title: 'CS201 Link 76', url: 'https://drive.google.com/open?id=1NcropOvDIGyoMDQSscJHety0V12bqERa&usp=drive_copy' },
      { title: 'CS201 Link 77', url: 'https://drive.google.com/open?id=1_bQujGFas1n8JTyo1FcKKG8M5iVuqfxX&usp=drive_copy' },
      { title: 'CS201 Link 78', url: 'https://drive.google.com/open?id=1GVta-rqVafDS7Loa9-jbR4GRmGe539Wo&usp=drive_copy' },
      { title: 'CS201 Link 79', url: 'https://drive.google.com/open?id=1VUjZstirmgzVoaizt5aWayb--ObnMo9K&usp=drive_copy' },
      { title: 'CS201 Link 80', url: 'https://drive.google.com/open?id=1Y-KDckeudKjKIGp3pzb3Vryde2IZ2OH0&usp=drive_copy' },
      { title: 'CS201 Link 81', url: 'https://drive.google.com/open?id=1-NhjKS_rLvxWci34TJLljNLPWLL-OUs5&usp=drive_copy' },
      { title: 'CS201 Link 82', url: 'https://drive.google.com/open?id=1G28GDrRTQRMg__8SeYIgMu5Xld2wpMvJ&usp=drive_copy' },
      { title: 'CS201 Link 83', url: 'https://drive.google.com/open?id=1nCkJk-VhHPtj0_d92_7PtdYNf0tlwBh6&usp=drive_copy' },
      { title: 'CS201 Link 84', url: 'https://drive.google.com/open?id=1vwK2f4n2cAqXWTdKNwKPc_KTCgIOfQWf&usp=drive_copy' },
      { title: 'CS201 Link 85', url: 'https://drive.google.com/open?id=1pRRmwpPwPBfCDQjEfYZ2-YGrGr8xy7l0&usp=drive_copy' },
      { title: 'CS201 Link 86', url: 'https://drive.google.com/open?id=1qn7YW3hAAxOtU7rd2xxjte1xer7HbgGo&usp=drive_copy' },
      { title: 'CS201 Link 87', url: 'https://drive.google.com/open?id=15-lbvXPJqRfWoiIEZLfdXWEytJYn80Xy&usp=drive_copy' },
      { title: 'CS201 Link 88', url: 'https://drive.google.com/open?id=198taabi0I_-wx_eyp-RLl9RYurf10uyV&usp=drive_copy' }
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
      { title: 'Waqar Siddhu Final Term File', url: 'https://drive.google.com/file/d/waqar' },
      { title: 'CS101 Link 1', url: 'https://drive.usercontent.google.com/u/0/uc?id=1I_1hmtf0AnhJjQrN4mfNbiTYg8qI7FNE&export=download' },
      { title: 'CS101 Link 2', url: 'https://drive.usercontent.google.com/u/0/uc?id=1yJOWhSV0s9w9qZdIBHVLP5Rgju6IHL76&export=download' },
      { title: 'CS101 Link 3', url: 'https://drive.usercontent.google.com/u/0/uc?id=1wc4D-n4LmjhgBUmxOuNi7k9UQyQwZuER&export=download' },
      { title: 'CS101 Link 4', url: 'https://drive.usercontent.google.com/u/0/uc?id=1yIIxjUkCCYOaBHfVDLRuOtAvXPV5n4Gt&export=download' },
      { title: 'CS101 Link 5', url: 'https://drive.usercontent.google.com/u/0/uc?id=1Sf0BDLTdQrqJDdns9aTiULLkYw1G5Gnk&export=download' },
      { title: 'CS101 Link 6', url: 'https://drive.usercontent.google.com/u/0/uc?id=1W2zOZWiLzcs61ydEo8O4OjVOc-TQJxUS&export=download' },
      { title: 'CS101 Link 7', url: 'https://drive.usercontent.google.com/u/0/uc?id=1WSyTWS0U989E9t5CIoeTtWnv8G1bL0BT&export=download' },
      { title: 'CS101 Link 8', url: 'https://drive.usercontent.google.com/u/0/uc?id=1p_mVY0NAxf9TvVT8u-K--WhZrb8X8W-U&export=download' },
      { title: 'CS101 Link 9', url: 'https://drive.usercontent.google.com/u/0/uc?id=1oIRC-DYa0pP5k1yQk0oy3l_6EgpxdUPb&export=download' },
      { title: 'CS101 Link 10', url: 'https://drive.usercontent.google.com/u/0/uc?id=1RKQIbYrjr1o9jK6vVpWj3QOpeq-guD7-&export=download' },
      { title: 'CS101 Link 11', url: 'https://drive.usercontent.google.com/u/0/uc?id=13ujblStUYPUkOZsXxdfIb233iADang7i&export=download' },
      { title: 'CS101 Link 12', url: 'https://drive.usercontent.google.com/u/0/uc?id=1L8lzDdShLA80TBXdMFERbkPezLvMmKuB&export=download' },
      { title: 'CS101 Link 13', url: 'https://drive.usercontent.google.com/u/0/uc?id=16Lo52dsmdCkmVWUphekCE98nbe1xzOmG&export=download' },
      { title: 'CS101 Link 14', url: 'https://drive.usercontent.google.com/u/0/uc?id=10BjbqYfOODtP7KyZac7NQ1JQVxiKdONC&export=download' },
      { title: 'CS101 Link 15', url: 'https://drive.usercontent.google.com/u/0/uc?id=1mza0S-TqXBBE8otXOvkTqXrw4WrorRw4&export=download' },
      { title: 'CS101 Link 16', url: 'https://drive.usercontent.google.com/u/0/uc?id=1nwTWSvXIUcHAAbRNkax6BGqwUXddF5-P&export=download' },
      { title: 'CS101 Link 17', url: 'https://drive.usercontent.google.com/u/0/uc?id=1UOgVlwfJewFsJy6Wy1OUXAAV1G_nK1pX&export=download' },
      { title: 'CS101 Link 18', url: 'https://drive.usercontent.google.com/u/0/uc?id=1ZdjRfGamvfIn2yP_6on1vuOLa68yNPcs&export=download' },
      { title: 'CS101 Link 19', url: 'https://drive.usercontent.google.com/u/0/uc?id=1ypD1j111hDe4TIvowoUbGV9nHBSf12sX&export=download' },
      { title: 'CS101 Link 20', url: 'https://drive.usercontent.google.com/u/0/uc?id=1ZeSTYXauSna5BpP-idfpts9PVAfk7O1J&export=download' },
      { title: 'CS101 Link 21', url: 'https://drive.usercontent.google.com/u/0/uc?id=1t3d0q5frB8owQMCUftE74MBaOQ5IWaf0&export=download' },
      { title: 'CS101 Link 22', url: 'https://drive.usercontent.google.com/u/0/uc?id=1xuT42D4YgtbLbIAYWIkRzf9ykCKAA6pU&export=download' },
      { title: 'CS101 Link 23', url: 'https://drive.usercontent.google.com/u/0/uc?id=1vQa1hYv2iweC4ALZ-x0poBYhVOa9nN6F&export=download' },
      { title: 'CS101 Link 24', url: 'https://drive.usercontent.google.com/u/0/uc?id=1P0UbnWSUANak0jdHGJ9K07HZiHzfssrx&export=download' },
      { title: 'CS101 Link 25', url: 'https://drive.usercontent.google.com/u/0/uc?id=1VnQT2Xj2onkVurjd1ar0QWAnnxXrKyXG&export=download' },
      { title: 'CS101 Link 26', url: 'https://drive.usercontent.google.com/u/0/uc?id=1VJM5ZU9RUHaVHSV8SCGLu_udEqAwStfG&export=download' },
      { title: 'CS101 Link 27', url: 'https://drive.usercontent.google.com/u/0/uc?id=1rUhfexWvLDvRCFOr7CpfuqiwK8KlfWDQ&export=download' },
      { title: 'CS101 Link 28', url: 'https://drive.usercontent.google.com/u/0/uc?id=1_X81T89HPFhIV5dcQ5eeHPI5eMVoFtF0&export=download' },
      { title: 'CS101 Link 29', url: 'https://drive.usercontent.google.com/u/0/uc?id=1qqlzcFQTAfCMISvYe_uBf1ATzrbo2uDA&export=download' },
      { title: 'CS101 Link 30', url: 'https://drive.usercontent.google.com/u/0/uc?id=17K0ZmVkw3gZRsrVSdvJzIw_IowxoPioX&export=download' },
      { title: 'CS101 Link 31', url: 'https://drive.usercontent.google.com/u/0/uc?id=1dj4aP_xjBRlw5D07Enx-CVgJ48wrqG9P&export=download' },
      { title: 'CS101 Link 32', url: 'https://drive.usercontent.google.com/u/0/uc?id=1r00Y7KSxo8qETT1asKaxn5-BFZBKmL_3&export=download' },
      { title: 'CS101 Link 33', url: 'https://drive.usercontent.google.com/u/0/uc?id=19emYk5beFfhkKQAuNrwcIlzbryD2UmXU&export=download' },
      { title: 'CS101 Link 34', url: 'https://drive.usercontent.google.com/u/0/uc?id=1Hzvx29_cwqB0UkS2bXQRPU5WPEVd0ujQ&export=download' },
      { title: 'CS101 Link 35', url: 'https://drive.usercontent.google.com/u/0/uc?id=1UhuHNT-3vLfx6VtH74AQuvOT4-Ox-20i&export=download' },
      { title: 'CS101 Link 36', url: 'https://drive.usercontent.google.com/u/0/uc?id=1JT5_PpRQDYYhaiVf8CtYElTSGnWcNC6S&export=download' },
      { title: 'CS101 Link 37', url: 'https://drive.usercontent.google.com/u/0/uc?id=1vOh-zi7crAVKai-5R5enad1ucggqUqcs&export=download' },
      { title: 'CS101 Link 38', url: 'https://drive.usercontent.google.com/u/0/uc?id=1GAkSRdj9UAGBnqTdxxabSYiywWOJ3VC5&export=download' },
      { title: 'CS101 Link 39', url: 'https://drive.usercontent.google.com/u/0/uc?id=1qHi_jiiH5YMxdNGn6NTZk-EFMeMPo8zi&export=download' },
      { title: 'CS101 Link 40', url: 'https://drive.usercontent.google.com/u/0/uc?id=1SnV8cSm3Dbgzox619dEXsXn0zLK71FtO&export=download' },
      { title: 'CS101 Link 41', url: 'https://drive.usercontent.google.com/u/0/uc?id=14Z2vnYAQEkZg7MpmiZ-xlOFQl8JMJy_7&export=download' },
      { title: 'CS101 Link 42', url: 'https://drive.usercontent.google.com/u/0/uc?id=1mOM-VwlC4Fv5dur2gLNessruqFztq0z5&export=download' },
      { title: 'CS101 Link 43', url: 'https://drive.usercontent.google.com/u/0/uc?id=1i-WQ9Gb-I8Gn-BwCEB-XjHVcPsoL80SV&export=download' },
      { title: 'CS101 Link 44', url: 'https://drive.usercontent.google.com/u/0/uc?id=1mM2vGCsksYrgnh-q4EoSJfFHaizDBM3g&export=download' },
      { title: 'CS101 Link 45', url: 'https://drive.usercontent.google.com/u/0/uc?id=1WjZIbeCdAf0j1VFGBTCEzoYYHLuNRtek&export=download' },
      { title: 'CS101 Link 46', url: 'https://drive.usercontent.google.com/u/0/uc?id=17VgbBXuFI_gUoQRW3FjpTnAY5Gzwj9WD&export=download' },
      { title: 'CS101 Link 47', url: 'https://drive.usercontent.google.com/u/0/uc?id=1NGd_2rn7yJxhFGqCCsK7HRBrpE7H-Uq-&export=download' },
      { title: 'CS101 Link 48', url: 'https://drive.usercontent.google.com/u/0/uc?id=1T2hI3J357Zj5Dkk-HEoHZUDE_0_Xdm9v&export=download' },
      { title: 'CS101 Link 49', url: 'https://drive.usercontent.google.com/u/0/uc?id=1O_DCxq1ItAJ6kt41bqAX8jVfVarLcj0l&export=download' },
      { title: 'CS101 Link 50', url: 'https://drive.usercontent.google.com/u/0/uc?id=1dMAr621TBVqyxd2u-zfExx7kwYHNUJkS&export=download' },
      { title: 'CS101 Link 51', url: 'https://drive.usercontent.google.com/u/0/uc?id=1lGYZ5EBOv09npWe7N3Gxjk5bWZthoKWx&export=download' },
      { title: 'CS101 Link 52', url: 'https://drive.google.com/open?id=18YTw4XG2CfEgB6HM3hbRebd2FkmoiNB-&usp=drive_copy' },
      { title: 'CS101 Link 53', url: 'https://drive.google.com/open?id=1zOTeuYX1uqUIG8U8MX2tU-eNS2-O0j3g&usp=drive_copy' },
      { title: 'CS101 Link 54', url: 'https://drive.google.com/open?id=1JnT_H_jiZebxrpAdKhNS4sARTzdlNP_E&usp=drive_copy' },
      { title: 'CS101 Link 55', url: 'https://drive.google.com/open?id=1XTQzEb18ZQGV17u9aHLIb6P_Q74Wq9TJ&usp=drive_copy' },
      { title: 'CS101 Link 56', url: 'https://drive.google.com/open?id=1OVs3eIJoqbMJrjc4B8dLH5UI_odqOtdK&usp=drive_copy' },
      { title: 'CS101 Link 57', url: 'https://drive.google.com/open?id=1J41G1HIzUErcaayZ2peDNbfb_QJ3VYix&usp=drive_copy' },
      { title: 'CS101 Link 58', url: 'https://drive.google.com/open?id=1lfJtXbq-83T83wUTYP8z7x8U16518xhg&usp=drive_copy' },
      { title: 'CS101 Link 59', url: 'https://drive.google.com/open?id=1hB7j3hy06W-RyMT6RJMF7Ck2KtXwWDMZ&usp=drive_copy' },
      { title: 'CS101 Link 60', url: 'https://drive.google.com/open?id=17e-pfcwXJI1ehZtE-8GKpynPXEg9UiMk&usp=drive_copy' },
      { title: 'CS101 Link 61', url: 'https://drive.google.com/open?id=1Uv9raUxEpc0SWhDsmVS65Pagx1h2urdP&usp=drive_copy' },
      { title: 'CS101 Link 62', url: 'https://drive.google.com/open?id=1MBC7LXeAXMIixxXAUZpew-L2OLWG7pdB&usp=drive_copy' },
      { title: 'CS101 Link 63', url: 'https://drive.google.com/open?id=1zmy9luvBA1AGXcDXEO61fOdpCNHsojZs&usp=drive_copy' },
      { title: 'CS101 Link 64', url: 'https://drive.google.com/open?id=1WOW2hGm-6_cf3NnW56DeAavY96jd_RO6&usp=drive_copy' },
      { title: 'CS101 Link 65', url: 'https://drive.google.com/open?id=1ZWJhXYTkCrMh7fNi7ZpmH1aR01BBakli&usp=drive_copy' },
      { title: 'CS101 Link 66', url: 'https://drive.google.com/open?id=1gjN0E1BltT6ghS4l1jmyoLQCS8N7zC3y&usp=drive_copy' },
      { title: 'CS101 Link 67', url: 'https://drive.google.com/open?id=13AorYpUmYZCfJEenXB5tnGiIBIrawM0J&usp=drive_copy' },
      { title: 'CS101 Link 68', url: 'https://drive.google.com/open?id=1HGaFG_MXJb3cNL4iN7hcDm0zbgO92D_8&usp=drive_copy' },
      { title: 'CS101 Link 69', url: 'https://drive.google.com/open?id=1CbwGQjaYkbLPgmZIY2uaziIOEJ__eSgI&usp=drive_copy' },
      { title: 'CS101 Link 70', url: 'https://drive.google.com/open?id=13yhtncB1Cbxnao5fEsA23vcaUXpMO-ab&usp=drive_copy' },
      { title: 'CS101 Link 71', url: 'https://drive.google.com/open?id=1gzJZ0NYoOPlf3RQPh2eUWfU3i9VkJOk5&usp=drive_copy' },
      { title: 'CS101 Link 72', url: 'https://drive.google.com/open?id=1Zrajc-NdpNGTDPakjg_HQdyxvUbA4Pep&usp=drive_copy' },
      { title: 'CS101 Link 73', url: 'https://drive.google.com/open?id=1BaZDnQ-yBAbdLQNJPESxadp-HBBKBGgs&usp=drive_copy' },
      { title: 'CS101 Link 74', url: 'https://drive.google.com/open?id=1ZUnI4eapgff9JnURWcQLAnKDWoSxz-nF&usp=drive_copy' },
      { title: 'CS101 Link 75', url: 'https://drive.google.com/open?id=17DHa6DKuky-5U6kiqnmVE5S_1OiBjIut&usp=drive_copy' },
      { title: 'CS101 Link 76', url: 'https://drive.google.com/open?id=1RE2haNdHBxAcffWS07C7euFWXEeQc9pL&usp=drive_copy' },
      { title: 'CS101 Link 77', url: 'https://drive.google.com/open?id=1S6QxY_xJfltBLxjYsn7lltvRbRxnUhFw&usp=drive_copy' },
      { title: 'CS101 Link 78', url: 'https://drive.google.com/open?id=1bRXof91QMskLQqW6aNx5vkt_hmV9yXli&usp=drive_copy' },
      { title: 'CS101 Link 79', url: 'https://drive.google.com/open?id=1nXWXFWYXiYAuGho662pnbkGP_pSABs3v&usp=drive_copy' },
      { title: 'CS101 Link 80', url: 'https://drive.google.com/open?id=1EymhAPxyyOsTapmOPoddMYQ_a0cHvte8&usp=drive_copy' },
      { title: 'CS101 Link 81', url: 'https://drive.google.com/open?id=14otUU3t4bnvNHHH4pRogLr58YIUgOD78&usp=drive_copy' },
      { title: 'CS101 Link 82', url: 'https://drive.google.com/open?id=1SFWelPe46TqVM0sU-74JUHFBO0YSdf__&usp=drive_copy' },
      { title: 'CS101 Link 83', url: 'https://drive.google.com/open?id=17R4BB_6G4aF1IdJzfSxLjv4_H4bo1Xz4&usp=drive_copy' },
      { title: 'CS101 Link 84', url: 'https://drive.google.com/open?id=10CZSfWEzeTJmmPPw8fq4otrgNvZ4yjoR&usp=drive_copy' },
      { title: 'CS101 Link 85', url: 'https://drive.google.com/open?id=1umzgODuhHNUlAncUZSuk1MINHCYlKoVB&usp=drive_copy' },
      { title: 'CS101 Link 86', url: 'https://drive.google.com/open?id=14viBwjfr_Be1iM-Mn5ZrNk1qqQ4CKrXd&usp=drive_copy' },
      { title: 'CS101 Link 87', url: 'https://drive.google.com/open?id=1MO_MbnbqkYCTT9MpqdDmXN_Kb_GtdVWI&usp=drive_copy' },
      { title: 'CS101 Link 88', url: 'https://drive.google.com/open?id=1ULstA7fM-N6Tr-C3c_wBN3yNkyf3-XFh&usp=drive_copy' },
      { title: 'CS101 Link 89', url: 'https://drive.google.com/open?id=1V33qTpp_p8CmrHr97KJaG0B4M43wWLx-&usp=drive_copy' },
      { title: 'CS101 Link 90', url: 'https://drive.google.com/open?id=1GDP8Ip7Ql0IyL4XnjgCXI8Mpufjg-Zvd&usp=drive_copy' },
      { title: 'CS101 Link 91', url: 'https://drive.google.com/open?id=1T-4EvH7xine4xWtUBqwrb1oRtQb83oli&usp=drive_copy' },
      { title: 'CS101 Link 92', url: 'https://drive.google.com/open?id=1oRjbCS4PsR5xjjs4Xe-4D5994JbZcj57&usp=drive_copy' },
      { title: 'CS101 Link 93', url: 'https://drive.google.com/open?id=1JIPAJNQwSxAlrOab14OKlrOuskjDXOF4&usp=drive_copy' },
      { title: 'CS101 Link 94', url: 'https://drive.google.com/open?id=1H17TK6-P-EKmE9i9nCGGCd5bgQw55EDS&usp=drive_copy' },
      { title: 'CS101 Link 95', url: 'https://drive.google.com/open?id=1BgxGitL7SqKBu1zoS49J7N80MrlsnfND&usp=drive_copy' },
      { title: 'CS101 Link 96', url: 'https://drive.google.com/open?id=1uS2iFTD5JhiugIAoU0WampaMgSUyZUm2&usp=drive_copy' },
      { title: 'CS101 Link 97', url: 'https://drive.google.com/open?id=1rqS_JxHcKWjwaQ5wE8Sp2pxTXCDCriHd&usp=drive_copy' },
      { title: 'CS101 Link 98', url: 'https://drive.google.com/open?id=1T9vlWAt7_ku7zBPHzyKFdNHyO6Z1ege8&usp=drive_copy' },
      { title: 'CS101 Link 99', url: 'https://drive.google.com/open?id=1luV97yKShfHUWpR7SZskN3EMOY66lo8h&usp=drive_copy' },
      { title: 'CS101 Link 100', url: 'https://drive.google.com/open?id=1OGEI677___E0BkUVgE4PYMQsTwx7v5Ga&usp=drive_copy' },
      { title: 'CS101 Link 101', url: 'https://drive.google.com/open?id=1QJkJYM4T95y9ILGrp5TarCTyKkttkDQ5&usp=drive_copy' },
      { title: 'CS101 Link 102', url: 'https://drive.google.com/open?id=1TCUWw0idgPC5XXuozNie20U-XQwe0raB&usp=drive_copy' },
      { title: 'CS101 Link 103', url: 'https://drive.google.com/open?id=118K1NtYlTqKsw0McAoOk45YQ7ItZSLaI&usp=drive_copy' },
      { title: 'CS101 Link 104', url: 'https://drive.google.com/open?id=1DGzAY7qFKgHNwKRkOiU1IPz3MrQM_Esd&usp=drive_copy' },
      { title: 'CS101 Link 105', url: 'https://drive.google.com/open?id=1hqYVQivJQ8hbq0_bpQw0j9EUADloFOIX&usp=drive_copy' },
      { title: 'CS101 Link 106', url: 'https://drive.google.com/open?id=1606KJ-OLkkRslV5zcS9hb2Fx8sEoxijN&usp=drive_copy' },
      { title: 'CS101 Link 107', url: 'https://drive.google.com/open?id=1V-3bHVsWMf_AHR__kqFmlkr4pspcLqY6&usp=drive_copy' },
      { title: 'CS101 Link 108', url: 'https://drive.google.com/open?id=1B2ZICLVelQds_cCrN5wJwk0IvXPuy-11&usp=drive_copy' },
      { title: 'CS101 Link 109', url: 'https://drive.google.com/open?id=1AjF72_4R_g_dSL713WUUH58avBVTbfuT&usp=drive_copy' },
      { title: 'CS101 Link 110', url: 'https://drive.google.com/open?id=1ibhYOv_MOO6OUBgK67IbPYxO2sADTcXP&usp=drive_copy' },
      { title: 'CS101 Link 111', url: 'https://drive.google.com/open?id=1kLySCTseLkoTRH44RduLiSrVLsZWdjbD&usp=drive_copy' },
      { title: 'CS101 Link 112', url: 'https://drive.google.com/open?id=16J1cuAGQqc-DPTMJN3BtXwxSsl7LbrAS&usp=drive_copy' },
      { title: 'CS101 Link 113', url: 'https://drive.google.com/open?id=1ng8et0ZGV6Mwe5ngXlwc9n4idLFXw7EZ&usp=drive_copy' },
      { title: 'CS101 Link 114', url: 'https://drive.google.com/open?id=10ArtkE9OPCt3kjB1EIcVowyl0dktLRGd&usp=drive_copy' },
      { title: 'CS101 Link 115', url: 'https://drive.google.com/open?id=1bQEr7zQw9h0PQQ5Nc6SI0S5P8YmhSph_&usp=drive_copy' },
      { title: 'CS101 Link 116', url: 'https://drive.google.com/open?id=15QZ3ka5hTBLOvLDA397z-yHIqjmMjLi1&usp=drive_copy' },
      { title: 'CS101 Link 117', url: 'https://drive.google.com/open?id=1asKw7p0QZxYbsiwAq-qbiDl1xkVXWGbG&usp=drive_copy' },
      { title: 'CS101 Link 118', url: 'https://drive.google.com/open?id=1wmhkpB6LuSksCQ0x0yqTC-4KwTxCBJba&usp=drive_copy' },
      { title: 'CS101 Link 119', url: 'https://drive.google.com/open?id=19QxVxaoXpd4WhCPsPH95uYbGmA9QiOje&usp=drive_copy' },
      { title: 'CS101 Link 120', url: 'https://drive.google.com/open?id=1DPHUOSvf5uIgO7vsGfW70UPvYZFk-7Pb&usp=drive_copy' },
      { title: 'CS101 Link 121', url: 'https://drive.google.com/open?id=1H8iksSo0nNCzfrE3q8eSaPAnZ_m-GtSM&usp=drive_copy' }
    ],
    current_papers: [
      {
        date: 'August 04, 2025',
        term: 'final',
        content: 'MCQs Topics:\n- Hardware components\n- Basics of Operating Systems\n- HTML tags\n\nSubjective:\n- What is the difference between RAM and ROM?\n- Write a simple HTML structure.'
      }
    ]
  },
  {
    id: 'PP-03',
    course_code: 'CS001',
    department: 'CS',
    title: 'Computer Proficiency License',
    links: [
      { title: 'CS001 Link 1', url: 'https://drive.usercontent.google.com/u/0/uc?id=1F_Podv4UdIVOIg0pKPw8LHQKzdrLq9QR&export=download' },
      { title: 'CS001 Link 2', url: 'https://drive.usercontent.google.com/u/0/uc?id=1AWvQa0QY-NZGcOod7Teb2pOH6-282-yU&export=download' },
      { title: 'CS001 Link 3', url: 'https://drive.usercontent.google.com/u/0/uc?id=1td8vEwi04jwmnobZnJ5Fn40FG4jWiXrh&export=download' },
      { title: 'CS001 Link 4', url: 'https://drive.usercontent.google.com/u/0/uc?id=1FvEwNj8IS3y0-i6TEIFvv-lEZUlBr3w0&export=download' },
      { title: 'CS001 Link 5', url: 'https://drive.usercontent.google.com/u/0/uc?id=1-kPYqZLHGxbXky5DZ2AXoo88MIC8tVP-&export=download' },
      { title: 'CS001 Link 6', url: 'https://drive.usercontent.google.com/u/0/uc?id=1OUA9ODmETvBcFHMo8B0UcX5WtCXI-H0M&export=download' },
      { title: 'CS001 Link 7', url: 'https://drive.usercontent.google.com/u/0/uc?id=1lvdqHy88-7dZB3QyePHOmMRUM0e25QHX&export=download' },
      { title: 'CS001 Link 8', url: 'https://drive.usercontent.google.com/u/0/uc?id=1yqb3UMv703VXboVlqaJxwW6NrLcv4dsX&export=download' },
      { title: 'CS001 Link 9', url: 'https://drive.usercontent.google.com/u/0/uc?id=1ty9WIEt19ilM9Hl8M2zofcony88oOYOT&export=download' },
      { title: 'CS001 Link 10', url: 'https://drive.usercontent.google.com/u/0/uc?id=1JnBsE9APQc66d_kIMf1QU4LqJ3gkt90x&export=download' },
      { title: 'CS001 Link 11', url: 'https://drive.usercontent.google.com/u/0/uc?id=1bGWfLxFn0Y2q-DM_htunhuAyvO31aXMH&export=download' },
      { title: 'CS001 Link 12', url: 'https://drive.usercontent.google.com/u/0/uc?id=1aHNo8Q4f9-CXvLLV-aMBLnszeMRkEfel&export=download' },
      { title: 'CS001 Link 13', url: 'https://drive.usercontent.google.com/u/0/uc?id=11I3EB67NrMWGaeiOvhiuI8BQRvHL6Lma&export=download' },
      { title: 'CS001 Link 14', url: 'https://drive.google.com/open?id=1PCfgCMO0zBV5aIe6qOUc2dVEezkyQveF&usp=drive_copy' },
      { title: 'CS001 Link 15', url: 'https://drive.google.com/open?id=14tFHRgwuhfV1j-1ViH55CVlK0DXg_Gmc&usp=drive_copy' },
      { title: 'CS001 Link 16', url: 'https://drive.google.com/open?id=1t7R9XUb8Ng4buMugy3yNHm0Y6RvsqWQa&usp=drive_copy' },
      { title: 'CS001 Link 17', url: 'https://drive.google.com/open?id=1m0c_xS1HtRPq1WJR8Hr6tKMyUcOOYwAZ&usp=drive_copy' },
      { title: 'CS001 Link 18', url: 'https://drive.google.com/open?id=1OK5-GNYdH5j5d9pNgLyd8bpMSDjXb_0S&usp=drive_copy' },
      { title: 'CS001 Link 19', url: 'https://drive.google.com/open?id=1ETRHgQXrfZrxjeZpjpKxKq0hMpiy92ut&usp=drive_copy' },
      { title: 'CS001 Link 20', url: 'https://drive.google.com/open?id=19eB2igiZe76xLSY8A6H5trUf-i1btaF4&usp=drive_copy' },
      { title: 'CS001 Link 21', url: 'https://drive.google.com/open?id=15DDV0V4BR4Gh5BnQkfTSrkJ9BlLd3yD-&usp=drive_copy' },
      { title: 'CS001 Link 22', url: 'https://drive.google.com/open?id=16dP-_9RCEpB6OZGu903jbINYIbqOo2cP&usp=drive_copy' }
    ],
    current_papers: []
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

const DEFAULT_ORDERS = [
  { id: 'ORD-7712', customer: 'Dr. Evelyn Vance', email: 'vance@blackmesa.tech', total: 2148.50, items: 2, status: 'Processing', date: '2026-11-12' },
  { id: 'ORD-7711', customer: 'Marcus Sterling', email: 'marcus@hyperion.io', total: 899.00, items: 1, status: 'Shipped', date: '2026-11-11' },
  { id: 'ORD-7710', customer: 'Amina Khatun', email: 'amina.k@synthwave.co', total: 578.00, items: 2, status: 'Completed', date: '2026-11-10' },
  { id: 'ORD-7709', customer: 'Julian Thorne', email: 'thorne@nexuscorp.net', total: 1249.50, items: 1, status: 'Completed', date: '2026-11-09' },
  { id: 'ORD-7708', customer: 'Elena Rostova', email: 'rostova@orion.dev', total: 349.00, items: 1, status: 'Pending', date: '2026-11-08' },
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
export async function dbGetProducts(): Promise<Product[]> {
  return getStoredData(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
}

export async function dbGetProductById(id: string): Promise<Product | undefined> {
  const products = await dbGetProducts();
  return products.find((p) => p.id === id);
}

export async function dbSaveProduct(product: any): Promise<Product[]> {
  const products = await dbGetProducts();
  const index = products.findIndex((p: any) => p.id === product.id);
  let updated: Product[];
  if (index >= 0) {
    updated = [...products];
    updated[index] = { ...updated[index], ...product };
  } else {
    const newProduct: Product = {
      ...product,
      id: product.id || ('PROD-' + Math.floor(100 + Math.random() * 900)),
      rating: product.rating ?? 5.0,
      reviewsCount: product.reviewsCount ?? 1,
      images: Array.isArray(product.images) && product.images.length > 0 ? product.images : [
        'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1000&auto=format&fit=crop&q=80'
      ],
      status: product.status || (product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock')
    };
    updated = [newProduct, ...products];
  }
  setStoredData(STORAGE_KEYS.PRODUCTS, updated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('stitch_products_updated'));
  }
  return updated;
}

export async function dbDeleteProduct(id: string): Promise<Product[]> {
  const products = await dbGetProducts();
  const updated = products.filter((p: any) => p.id !== id);
  setStoredData(STORAGE_KEYS.PRODUCTS, updated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('stitch_products_updated'));
  }
  return updated;
}

// Cart Management API
export async function dbGetCart(): Promise<CartItem[]> {
  return getStoredData(STORAGE_KEYS.CART, []);
}

export async function dbAddToCart(product: any, quantity: number = 1): Promise<CartItem[]> {
  const cart = await dbGetCart();
  const existingIndex = cart.findIndex((item) => item.productId === product.id);
  let updated: CartItem[];

  if (existingIndex >= 0) {
    updated = [...cart];
    updated[existingIndex].quantity += quantity;
  } else {
    const newItem: CartItem = {
      id: 'CART-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      productId: product.id,
      name: product.name,
      price: product.price,
      comparePrice: product.comparePrice,
      image: Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=80',
      category: product.category || 'Tech',
      quantity: quantity
    };
    updated = [newItem, ...cart];
  }

  setStoredData(STORAGE_KEYS.CART, updated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('stitch_cart_updated', { detail: updated }));
  }
  return updated;
}

export async function dbUpdateCartQty(productId: string, quantity: number): Promise<CartItem[]> {
  const cart = await dbGetCart();
  let updated: CartItem[];
  if (quantity <= 0) {
    updated = cart.filter((item) => item.productId !== productId);
  } else {
    updated = cart.map((item) =>
      item.productId === productId ? { ...item, quantity } : item
    );
  }
  setStoredData(STORAGE_KEYS.CART, updated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('stitch_cart_updated', { detail: updated }));
  }
  return updated;
}

export async function dbRemoveFromCart(productId: string): Promise<CartItem[]> {
  return dbUpdateCartQty(productId, 0);
}

export async function dbClearCart(): Promise<CartItem[]> {
  setStoredData(STORAGE_KEYS.CART, []);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('stitch_cart_updated', { detail: [] }));
  }
  return [];
}

// Wishlist Management API
export async function dbGetWishlist(): Promise<string[]> {
  return getStoredData(STORAGE_KEYS.WISHLIST, []);
}

export async function dbToggleWishlist(productId: string): Promise<string[]> {
  const wishlist = await dbGetWishlist();
  const exists = wishlist.includes(productId);
  const updated = exists ? wishlist.filter((id) => id !== productId) : [...wishlist, productId];
  setStoredData(STORAGE_KEYS.WISHLIST, updated);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('stitch_wishlist_updated', { detail: updated }));
  }
  return updated;
}

// Orders API
export async function dbGetOrders(): Promise<any[]> {
  return getStoredData(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
}

export async function dbCreateOrder(orderData: { customer: string; email: string; total: number; items: number; cartItems?: any[] }): Promise<any> {
  const orders = await dbGetOrders();
  const newOrder = {
    id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
    customer: orderData.customer,
    email: orderData.email,
    total: orderData.total,
    items: orderData.items,
    status: 'Processing',
    date: new Date().toISOString().split('T')[0],
  };
  const updated = [newOrder, ...orders];
  setStoredData(STORAGE_KEYS.ORDERS, updated);
  await dbClearCart();
  return newOrder;
}

export async function dbUpdateOrderStatus(id: string, status: string): Promise<any[]> {
  const orders = await dbGetOrders();
  const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
  setStoredData(STORAGE_KEYS.ORDERS, updated);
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
        department: courseCode.replace(/[0-9]/g, ''),
        title: `Virtual University ${courseCode} Past Papers`,
        links: [
          { title: `${courseCode} Midterm Solved`, url: "#" },
          { title: `${courseCode} Final Term Mega File`, url: "#" }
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

export async function dbAddLog(event?: any, status?: any, latency?: any) { return []; }
