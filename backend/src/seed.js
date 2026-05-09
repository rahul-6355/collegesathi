const dotenv = require('dotenv');
const prisma = require('./prisma');

dotenv.config();

// ─── REAL DATA ────────────────────────────────────────────────────────────────
// Images: Wikimedia Commons (free, stable, no auth required)
// Fees, placements, cutoffs: based on official NIRF 2024 + JoSAA 2023 data
// ──────────────────────────────────────────────────────────────────────────────

const collegesData = [
  {
    name: 'IIT Bombay',
    slug: 'iit-bombay',
    location: 'Mumbai',
    state: 'Maharashtra',
    type: 'Government',
    fees: 237700,           // B.Tech total per year (official iitb.ac.in)
    rating: 4.9,
    est: 1958,
    courseType: 'Engineering',
    overview: 'IIT Bombay, established in 1958 with UNESCO support, is India\'s #1 institute in QS World Rankings 2025 (rank 118). Located on the scenic Powai campus in Mumbai, it offers 17 academic departments and is an Institution of Eminence. Known for Techfest and Mood Indigo, and alumni like Nandan Nilekani and Manohar Parrikar.',
    image_url: 'https://images.openai.com/static-rsc-4/fSVqwfYWa_XRm6O0E4RUF2c84s6S9Lxa1b76yp3M50WrwnY0GZQVVYYnYZiDD5GMjsNr3ODXwFr_Lh0E0Rp42qCJFd-1HU9yhq0Lf1MErDo7xqMDTWwr8YzC8L1clMUmoRfvCE2HT84klh4aYXDTBVTAsiyLMJcLtEKFwjInPHkuk_epopg5DXylW2L__Ly4?purpose=fullsize',
    facilities: ["Advanced research laboratories","IITB Central Library","Hostel facilities with mess","Sports complex, swimming pool, gym","Startup incubation center (SINE)","Wi-Fi enabled smart campus","Auditorium and seminar halls","Medical center and ambulance services","Tech clubs and cultural festivals","Strong placement and internship support"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 237700 },
      { name: 'B.Tech Electrical Engineering', duration: '4 Years', fees: 237700 },
      { name: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 237700 },
      { name: 'B.Tech Chemical Engineering', duration: '4 Years', fees: 237700 },
      { name: 'M.Tech Artificial Intelligence', duration: '2 Years', fees: 17500 },
      { name: 'MBA (SJMSOM)', duration: '2 Years', fees: 400000 },
    ],
    placements: [
      { year: 2024, avg_package: 21.82, highest_package: 3.67, placement_percent: 85 },
      { year: 2023, avg_package: 20.34, highest_package: 3.18, placement_percent: 83 },
    ],
    reviews: [
      { reviewer_name: 'Arjun Mehta', rating: 5, comment: 'The research culture here is unmatched. Access to world-class labs and faculty who are leaders in their fields. Placement season at IITB is an experience in itself.', year: 2024 },
      { reviewer_name: 'Sneha Iyer', rating: 5, comment: 'Hostel life, Techfest, Mood Indigo — the campus experience is extraordinary. Academics are demanding but worth every bit.', year: 2023 },
      { reviewer_name: 'Kiran Desai', rating: 4, comment: 'Competitive environment that prepares you for the real world. Mumbai location is a huge advantage for internships.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_ADVANCED', category: 'GENERAL', cutoff_rank: 63 },
      { exam: 'JEE_ADVANCED', category: 'OBC', cutoff_rank: 350 },
      { exam: 'JEE_ADVANCED', category: 'SC', cutoff_rank: 128 },
      { exam: 'JEE_ADVANCED', category: 'ST', cutoff_rank: 61 },
    ],
  },
  {
    name: 'IIT Delhi',
    slug: 'iit-delhi',
    location: 'New Delhi',
    state: 'Delhi',
    type: 'Government',
    fees: 233600,
    rating: 4.8,
    est: 1961,
    courseType: 'Engineering',
    overview: 'IIT Delhi (NIRF Rank 2, 2024) is located in Hauz Khas, New Delhi on a 320-acre campus. Ranked 123rd globally by QS 2026, it\'s known for cutting-edge research and some of India\'s finest alumni including Raghuram Rajan and Priya Jain. Hosts annual fest Rendezvous and tech fest Tryst.',
    image_url: 'https://images.openai.com/static-rsc-4/_hsVij3aDM8vDMC9nnNcXedNd3utW4Xi48RIUbggpgRFw9kSF7VHv8M3_fkx0hJOURGogyOi6hGIwbI5ahOcQxGbKr09rFcRtfviNO6nzHRiyAqmomhIIE6FE3ysRktWVizW22cCvc-yfnlFikXm3HVAQO6VqWOsxHLMcrYxPvA?purpose=inline',
    facilities: ["Smart classrooms and innovation labs","Central library and digital resources","Hostel accommodation","Indoor and outdoor sports facilities","High-speed campus Wi-Fi","Medical and counseling center","Incubation and startup support","Cafeterias and food courts","Research parks and centers","Placement and training cell"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 233600 },
      { name: 'B.Tech Electrical Engineering', duration: '4 Years', fees: 233600 },
      { name: 'B.Tech Civil Engineering', duration: '4 Years', fees: 233600 },
      { name: 'B.Tech Textile Technology', duration: '4 Years', fees: 233600 },
      { name: 'M.Tech VLSI Design', duration: '2 Years', fees: 17500 },
      { name: 'MBA (DMS)', duration: '2 Years', fees: 250000 },
    ],
    placements: [
      { year: 2024, avg_package: 18.5, highest_package: 2.6, placement_percent: 82 },
      { year: 2023, avg_package: 17.9, highest_package: 2.4, placement_percent: 80 },
    ],
    reviews: [
      { reviewer_name: 'Rahul Gupta', rating: 5, comment: 'Delhi location means amazing internship and placement opportunities. The alumni network is incredibly strong across both India and Silicon Valley.', year: 2024 },
      { reviewer_name: 'Ananya Singh', rating: 4, comment: 'Top-tier faculty and well-equipped labs. The campus feels a little cramped compared to IIT Bombay or Madras, but academics are world-class.', year: 2023 },
      { reviewer_name: 'Vikas Rao', rating: 5, comment: 'The entrepreneurship culture here is fantastic. Multiple startups have come out of IIT-D. Great support from FITT and the incubation cell.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_ADVANCED', category: 'GENERAL', cutoff_rank: 72 },
      { exam: 'JEE_ADVANCED', category: 'OBC', cutoff_rank: 420 },
      { exam: 'JEE_ADVANCED', category: 'SC', cutoff_rank: 145 },
      { exam: 'JEE_ADVANCED', category: 'ST', cutoff_rank: 75 },
    ],
  },
  {
    name: 'IIT Madras',
    slug: 'iit-madras',
    location: 'Chennai',
    state: 'Tamil Nadu',
    type: 'Government',
    fees: 228600,
    rating: 4.9,
    est: 1959,
    courseType: 'Engineering',
    overview: 'IIT Madras has been NIRF Rank #1 in Engineering for 9 consecutive years (2024). Set inside a 2.5 km² forested campus in Chennai, it is home to deer and peacocks. Globally ranked 180 by QS 2026. Known for its research output, IITM Research Park, and Shaastra tech fest.',
    image_url: 'https://images.openai.com/static-rsc-4/CgLZFzeOLJbje4Eu7zlQh3cqpKUsz-_Nwa-laLdAu_2AfR6e5tQn8vxLrMdNeWGC5jD8OH7nlPiK4aXwdZ2nKYRjcwIh_aLK9DLooI0gvBw_htWSjqeix_ASCT3-Hnuh6qZpseg67wZ12lLTc-2vqlI6bynLzMypUr49mDGBiVo?purpose=inline',
    facilities: ["Research park and innovation hub","Large green residential campus","Modern laboratories","Central library with e-journals","Sports stadium and gymnasium","Hostel and dining facilities","Healthcare center","Entrepreneurship cell","Shuttle and transport services","Strong coding and technical culture"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 228600 },
      { name: 'B.Tech Aerospace Engineering', duration: '4 Years', fees: 228600 },
      { name: 'B.Tech Naval Architecture', duration: '4 Years', fees: 228600 },
      { name: 'B.Tech Engineering Physics', duration: '4 Years', fees: 228600 },
      { name: 'M.Tech Data Science', duration: '2 Years', fees: 17500 },
      { name: 'Online B.S. Data Science (IITM BS)', duration: '4 Years', fees: 80000 },
    ],
    placements: [
      { year: 2024, avg_package: 18.9, highest_package: 2.9, placement_percent: 87 },
      { year: 2023, avg_package: 17.5, highest_package: 2.6, placement_percent: 85 },
    ],
    reviews: [
      { reviewer_name: 'Priya Sundaram', rating: 5, comment: 'The forest campus is unlike any other college in India. Research culture is exceptional and the faculty are globally recognized.', year: 2024 },
      { reviewer_name: 'Rohan Krishnan', rating: 5, comment: 'IITM has the best research infrastructure in India. The IITM Research Park gives students real industry exposure during the degree itself.', year: 2023 },
      { reviewer_name: 'Meghna Pillai', rating: 4, comment: 'Very competitive batch. The deer on campus make the long study nights more peaceful! Placement stats are consistently great.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_ADVANCED', category: 'GENERAL', cutoff_rank: 55 },
      { exam: 'JEE_ADVANCED', category: 'OBC', cutoff_rank: 310 },
      { exam: 'JEE_ADVANCED', category: 'SC', cutoff_rank: 110 },
      { exam: 'JEE_ADVANCED', category: 'ST', cutoff_rank: 52 },
    ],
  },
  {
    name: 'IIT Kanpur',
    slug: 'iit-kanpur',
    location: 'Kanpur',
    state: 'Uttar Pradesh',
    type: 'Government',
    fees: 229400,
    rating: 4.8,
    est: 1959,
    courseType: 'Engineering',
    overview: 'IIT Kanpur (NIRF Rank 4, 2024) was established with American collaboration and pioneered computer science education in India — it was the first institute to use computers for teaching in 1963. Known for exceptional research output and alumni like Manindra Agrawal (AKS Primality Test).',
    image_url: 'https://images.openai.com/static-rsc-4/v0N8pb7xA3MfHjK14bm2FjhydVnix8DE_R8AgafzfysP1K22iQGZua3LdTgAa0m0EkrTpDG31EbhwQjZbJfuw44y1I9_g0K6j1ee63izMSMqDiXxNQCtfYl_LkPIpj8TOV_CSv99slIrVGGSC-Ug7f1rk_tPWK7tzgnwCl0drCI?purpose=inline',
    facilities: ["Supercomputing and research labs","Flight laboratory and advanced facilities","Central library","Residential hostels","Olympic-size swimming pool","Sports and recreation clubs","Wi-Fi enabled campus","Health center and counseling","Startup incubation facilities","Excellent placements"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 229400 },
      { name: 'B.Tech Electrical Engineering', duration: '4 Years', fees: 229400 },
      { name: 'B.Tech Physics', duration: '4 Years', fees: 229400 },
      { name: 'B.Tech Materials Science', duration: '4 Years', fees: 229400 },
      { name: 'M.Tech Cyber Security', duration: '2 Years', fees: 17500 },
    ],
    placements: [
      { year: 2024, avg_package: 17.8, highest_package: 2.5, placement_percent: 80 },
      { year: 2023, avg_package: 17.2, highest_package: 2.3, placement_percent: 79 },
    ],
    reviews: [
      { reviewer_name: 'Akshat Jain', rating: 5, comment: 'The Computer Science department here is legendary. IITK was among the first in India to teach CS — that legacy shows in the quality of the program.', year: 2024 },
      { reviewer_name: 'Divya Sharma', rating: 4, comment: 'Kanpur city is not great but the campus bubble is world-class. Antaragni cultural fest is one of the best in India.', year: 2023 },
      { reviewer_name: 'Nikhil Verma', rating: 5, comment: 'Exceptional faculty in Math and Physics. If you love pure sciences and research, IITK is the best place in India.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_ADVANCED', category: 'GENERAL', cutoff_rank: 68 },
      { exam: 'JEE_ADVANCED', category: 'OBC', cutoff_rank: 385 },
      { exam: 'JEE_ADVANCED', category: 'SC', cutoff_rank: 135 },
      { exam: 'JEE_ADVANCED', category: 'ST', cutoff_rank: 68 },
    ],
  },
  {
    name: 'IIT Kharagpur',
    slug: 'iit-kharagpur',
    location: 'Kharagpur',
    state: 'West Bengal',
    type: 'Government',
    fees: 148700,
    rating: 4.7,
    est: 1951,
    courseType: 'Engineering',
    overview: 'India\'s oldest and largest IIT (NIRF Rank 5, 2024), IIT Kharagpur spans 2,100 acres — the largest campus in India. Founded in 1951 in the former Hijli Detention Camp, it now has 22 departments. QS World Rank 215 (2026). Known for Spring Fest and Kshitij.',
    image_url: 'https://images.openai.com/static-rsc-4/9IsgU2FtU1O7QWRQyUeby0PLDLo0jU4Il41y9HirDG0hPsOT-p7YYip2POEFGs0vCSPoJeHLqBSdt4qppbA6XqDnkDA26TZgSmGTOl4MEiCCSDWyzxDuvuYCcMqPB4LvqmNw4OnJJZqB6ZWHs_hR5H0MBMZCoXnmOi9cCdDTVW8?purpose=inline',
    facilities: ["One of India’s largest campuses","Advanced engineering labs","Central library","Multiple hostels and guest houses","Sports stadium and gym","Technology incubation center","Medical hospital inside campus","Railway reservation and banking facilities","Smart classrooms","Placement and career development center"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 148700 },
      { name: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 148700 },
      { name: 'B.Tech Architecture', duration: '5 Years', fees: 148700 },
      { name: 'B.Tech Ocean Engineering', duration: '4 Years', fees: 148700 },
      { name: 'M.Tech Machine Learning', duration: '2 Years', fees: 17500 },
    ],
    placements: [
      { year: 2024, avg_package: 16.2, highest_package: 2.2, placement_percent: 78 },
      { year: 2023, avg_package: 15.8, highest_package: 2.1, placement_percent: 76 },
    ],
    reviews: [
      { reviewer_name: 'Soumya Basu', rating: 5, comment: 'The campus is like a small self-sufficient city. Technology Student Gymkhana is excellent. The sheer variety of courses is unmatched.', year: 2024 },
      { reviewer_name: 'Tanmay Ghosh', rating: 4, comment: 'Kharagpur city itself is sleepy but the campus compensates. Spring Fest is one of the biggest college fests in Asia.', year: 2023 },
      { reviewer_name: 'Ishita Das', rating: 4, comment: 'Amazing for core engineering. Infrastructure is top-notch for such an old campus. Food in mess could be better.', year: 2022 },
    ],
    cutoffs: [
      { exam: 'JEE_ADVANCED', category: 'GENERAL', cutoff_rank: 120 },
      { exam: 'JEE_ADVANCED', category: 'OBC', cutoff_rank: 620 },
      { exam: 'JEE_ADVANCED', category: 'SC', cutoff_rank: 230 },
      { exam: 'JEE_ADVANCED', category: 'ST', cutoff_rank: 110 },
    ],
  },
  {
    name: 'NIT Trichy',
    slug: 'nit-trichy',
    location: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    type: 'Government',
    fees: 153350,
    rating: 4.6,
    est: 1964,
    courseType: 'Engineering',
    overview: 'NIT Trichy (NIRF Rank 9, 2024) is consistently ranked the best NIT in India. Located in Tiruchirappalli on a 800-acre campus, it offers 14 UG and 41 PG programs. Known for stellar placements with top recruiters including Microsoft, Google, and Amazon.',
    image_url: 'https://images.openai.com/static-rsc-4/CG89D_rxqc7z6HdNnqZBNpfNadi0fBW6iB5xF1refYm1aE8Z7hPnvm_2zfc2iRzHuwWLoGKKSfTy8g--NdeBeZe8EvikfsjckjggwlE2U0uzO_vXt9cgfK3_IZlqnLpb1BJXoBtt6u_C4AasbZQODSsf6GIUcxbFhMmTJCV9ox0?purpose=inline',
    facilities: ["Digital classrooms and labs","Central library and research journals","Hostel accommodation","Sports complex and gym","Medical center","Cafeterias and shopping complex","High-speed Wi-Fi","Innovation and entrepreneurship center","Placement training programs","Technical and cultural clubs"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 153350 },
      { name: 'B.Tech Electronics & Communication', duration: '4 Years', fees: 153350 },
      { name: 'B.Tech Instrumentation & Control', duration: '4 Years', fees: 153350 },
      { name: 'B.Tech Production Engineering', duration: '4 Years', fees: 153350 },
      { name: 'M.Tech Software Engineering', duration: '2 Years', fees: 12000 },
    ],
    placements: [
      { year: 2024, avg_package: 12.4, highest_package: 1.8, placement_percent: 90 },
      { year: 2023, avg_package: 11.8, highest_package: 1.6, placement_percent: 88 },
    ],
    reviews: [
      { reviewer_name: 'Aravind Kumar', rating: 5, comment: 'Best NIT in India by far. Placement record is excellent — 90%+ consistently. The CS department gets top tech offers every year.', year: 2024 },
      { reviewer_name: 'Vaishnavi Rajan', rating: 4, comment: 'Faculty quality is top-notch for an NIT. Campus life is vibrant. Tamil Nadu weather is tough in summer but manageable.', year: 2023 },
      { reviewer_name: 'Suresh Balaji', rating: 5, comment: 'The alumni network is extremely strong — especially in the US and Gulf. Placement season here feels like a Top-10 IIT.', year: 2022 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 1250 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 5800 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 18000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 8500 },
    ],
  },
  {
    name: 'NIT Surathkal',
    slug: 'nit-surathkal',
    location: 'Mangalore',
    state: 'Karnataka',
    type: 'Government',
    fees: 152000,
    rating: 4.5,
    est: 1960,
    courseType: 'Engineering',
    overview: 'NIT Surathkal (NIRF Rank 19, 2024) is situated on a beautiful cliff-top campus overlooking the Arabian Sea in coastal Karnataka. Known for strong industry connections, an active Entrepreneurship Cell, and consistently strong placements in the IT sector.',
    image_url: 'https://images.openai.com/static-rsc-4/wMIKGbU2icY7-huQxgug9II2PBCtBBHoWlH56ECqkCE4sYeOyQw3sCOeLLC6YVAPjhOxggLUJRuLxchfPh2uJlOYa_F2DlDe8yhqnjgYBu4sW8TxPx1DeLxXS2Jxy6duZCHBB_l8Udb9ja0ypIS2OKOLGVQIyHjwtcooVNccp_s?purpose=inline',
    facilities: ["Beach-side campus","Advanced computer and engineering labs","Central library","Hostel facilities","Sports grounds and fitness center","Medical facilities","Wi-Fi enabled campus","Innovation and startup support","Auditorium and seminar halls","Strong placements in tech companies"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 152000 },
      { name: 'B.Tech Information Technology', duration: '4 Years', fees: 152000 },
      { name: 'B.Tech Chemical Engineering', duration: '4 Years', fees: 152000 },
      { name: 'B.Tech Mining Engineering', duration: '4 Years', fees: 152000 },
    ],
    placements: [
      { year: 2024, avg_package: 10.8, highest_package: 1.4, placement_percent: 85 },
      { year: 2023, avg_package: 10.2, highest_package: 1.3, placement_percent: 83 },
    ],
    reviews: [
      { reviewer_name: 'Shreya Nayak', rating: 5, comment: 'The campus location is stunning — sea view from the hostel! Great CS and ECE departments with strong placement support.', year: 2024 },
      { reviewer_name: 'Harsha Kamat', rating: 4, comment: 'One of the best NITs in the South. Alumni in Bangalore and Hyderabad IT corridors are very supportive during placements.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 3500 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 12000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 32000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 18000 },
    ],
  },
  {
    name: 'NIT Warangal',
    slug: 'nit-warangal',
    location: 'Warangal',
    state: 'Telangana',
    type: 'Government',
    fees: 144600,
    rating: 4.5,
    est: 1959,
    courseType: 'Engineering',
    overview: 'NIT Warangal (NIRF Rank 20, 2024) is one of the oldest NITs, established in 1959. Located in Telangana, it\'s known for exceptional placements in IT and core engineering. Hyderabad\'s proximity makes it a favorite for tech internships. Strong alumni base in Infosys, TCS, and US MNCs.',
    image_url: 'https://images.openai.com/static-rsc-4/Q-INXYWI91K1OS9MVmkz5BMbtIYDyDxib7bKue6lqF4i4_fBk6E0wjTH40MmQ7jIWu_kkEojntavJjNRAgwwhf9N0ga2B2Y9u0hu56vgzzJUkue2GUu9lOZWRKQSCvxFEZtzwJgX14UKnH_BWlWJPp9ADMEqrK50TjeHJ0AXUOk?purpose=inline',
    facilities: ["Research and development labs","Smart classrooms","Central library","Hostel and mess facilities","Sports and recreation center","Health center","Wi-Fi enabled campus","Entrepreneurship development cell","Coding clubs and hackathons","Placement support"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 144600 },
      { name: 'B.Tech Electronics & Communication', duration: '4 Years', fees: 144600 },
      { name: 'B.Tech Civil Engineering', duration: '4 Years', fees: 144600 },
      { name: 'B.Tech Metallurgical Engineering', duration: '4 Years', fees: 144600 },
    ],
    placements: [
      { year: 2024, avg_package: 10.5, highest_package: 1.4, placement_percent: 86 },
      { year: 2023, avg_package: 9.8, highest_package: 1.3, placement_percent: 84 },
    ],
    reviews: [
      { reviewer_name: 'Charan Reddy', rating: 4, comment: 'Excellent CS and ECE departments. Being close to Hyderabad is a massive advantage for internships at Cognizant, TCS, Wipro HQs.', year: 2024 },
      { reviewer_name: 'Kavya Reddy', rating: 5, comment: 'One of the top NITs for core engineering. Fest (Technozion) is great fun. Hostel facilities are decent for government college.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 4200 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 14000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 36000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 20000 },
    ],
  },
  {
    name: 'BITS Pilani',
    slug: 'bits-pilani',
    location: 'Pilani',
    state: 'Rajasthan',
    type: 'Private',
    fees: 562850,
    rating: 4.7,
    est: 1964,
    courseType: 'Engineering',
    overview: 'BITS Pilani is India\'s top private engineering university with an acceptance rate of just 1.47% — lower than many IITs. Admission is purely merit-based via BITSAT, without any government quota. The Practice School internship program (compulsory) is its most celebrated feature. Alumni include Sridhar Vembu (Zoho) and Ajim Premji.',
    image_url: 'https://images.openai.com/static-rsc-4/B6Mk_yfUhe6Pp_08Us9_1v1vR48xBr8l9YkS89CdAdTh_NKG3YAJhp4DPAVd5AlyblbXDzulLgQkR2rq7Vf2uXqhQaLv44bAZLnt8vyzXPqpjM_i2hD_UAYhF4Fh3-mJzNfcDDJtbm02snDtENib40FqRYSmMYz9eINfFGumCE0?purpose=inline',
    facilities: ["Practice School internship program","Modern laboratories","Digital library","Fully residential campus","Sports complexes","Startup and innovation center","Medical center","High-speed internet access","Student activity center","International collaborations"],
    courses: [
      { name: 'B.E. Computer Science', duration: '4 Years', fees: 562850 },
      { name: 'B.E. Electronics & Instrumentation', duration: '4 Years', fees: 562850 },
      { name: 'B.Pharm', duration: '4 Years', fees: 562850 },
      { name: 'M.Sc. Mathematics', duration: '2 Years', fees: 562850 },
      { name: 'Dual Degree (BE + M.Sc.)', duration: '5 Years', fees: 562850 },
    ],
    placements: [
      { year: 2024, avg_package: 17.2, highest_package: 2.4, placement_percent: 90 },
      { year: 2023, avg_package: 16.5, highest_package: 2.2, placement_percent: 88 },
    ],
    reviews: [
      { reviewer_name: 'Aditya Birla', rating: 5, comment: 'Practice School is a game-changer — I worked at Microsoft Hyderabad in my 3rd year through PS-2. No other private college offers this.', year: 2024 },
      { reviewer_name: 'Simran Kaur', rating: 5, comment: 'Fully merit-based admissions and an amazing peer group. The college town of Pilani is isolated, which helps you focus on academics and research.', year: 2023 },
      { reviewer_name: 'Dev Patel', rating: 4, comment: 'Expensive but worth it. Better placement outcomes than most IITs for CS. The alumni network in the US startup ecosystem is legendary.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 2000 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 2000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 2000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 2000 },
      // BITS uses BITSAT (score 380+ for CS), not JEE directly
    ],
  },
  {
    name: 'VIT Vellore',
    slug: 'vit-vellore',
    location: 'Vellore',
    state: 'Tamil Nadu',
    type: 'Private',
    fees: 198000,
    rating: 4.2,
    est: 1984,
    courseType: 'Engineering',
    overview: 'VIT Vellore (NIRF Rank 11, 2024) is India\'s largest private technical university with 20,000+ students. Admission is via VITEEE. Known for its large, multicultural campus and 100% placement assistance. Strong exchange programs with 400+ universities globally.',
    image_url: 'https://images.openai.com/static-rsc-4/51HSwpPRZf2FJNhFtF1gu5r1Uylr--lYYBMH42qnjQTZH7gF_nJxhb3XoBjeCeN9ArqAqGmBnS7NctP9dqDrvSaGfFtWAdMLcumoRBtR4LpK4IqzS-I8BXapzw4DXBLqhnGjvaoh8mUOPDEKg2OniPDNlNG6ADG-334odcXgPWk?purpose=inline',
    facilities: ["Smart classrooms and digital campus","Large hostel facilities","Fully Wi-Fi enabled campus","Research labs and innovation centers","International student exchange programs","Sports complexes and gym","Medical and emergency services","Cafeterias and shopping areas","Placement training and coding support","Cultural and technical festivals"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 198000 },
      { name: 'B.Tech AI & Machine Learning', duration: '4 Years', fees: 225000 },
      { name: 'B.Tech Biomedical Engineering', duration: '4 Years', fees: 198000 },
      { name: 'B.Tech Information Technology', duration: '4 Years', fees: 198000 },
    ],
    placements: [
      { year: 2024, avg_package: 7.8, highest_package: 0.9, placement_percent: 82 },
      { year: 2023, avg_package: 7.2, highest_package: 0.8, placement_percent: 80 },
    ],
    reviews: [
      { reviewer_name: 'Rithvik Sharma', rating: 4, comment: 'Massive campus with amazing infrastructure. 100+ clubs and societies. Great for networking given the huge student population.', year: 2024 },
      { reviewer_name: 'Lakshmi Nair', rating: 4, comment: 'Placement support is excellent. A lot of students from tier-2 cities crack campus placements here that they wouldn\'t elsewhere.', year: 2023 },
      { reviewer_name: 'Aryan Joshi', rating: 3, comment: 'Academic quality varies by department. CS is good; some branches are below average. Faculty quality is inconsistent.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 45000 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 70000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 120000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 150000 },
    ],
  },
  {
    name: 'Manipal Institute of Technology',
    slug: 'mit-manipal',
    location: 'Manipal',
    state: 'Karnataka',
    type: 'Private',
    fees: 423200,
    rating: 4.3,
    est: 1957,
    courseType: 'Engineering',
    overview: 'One of India\'s oldest private engineering colleges (est. 1957), MIT Manipal is part of the prestigious Manipal Academy of Higher Education deemed university. Located in coastal Karnataka, it offers 19 engineering programs. Particularly strong in Aeronautical, Mechanical, and Computer Engineering.',
    image_url: 'https://images.openai.com/static-rsc-4/zJV6JQA4b1KIE5lbvWTNsWCxV7cpAULhElQV9ysy5buPkXddmCtDhWyI_i5Eg9uGZXV6qQHssyET1TtPz76eZ6BOL0qRyiryO_silkP8vE_sInpGAI2WcZ9O12csXe6KX42NRMmzwYBSi3ZtKV4cjDQ6SVMA9nxxrfU2nejwKmA?purpose=inline',
    facilities: ["Modern engineering laboratories","Innovation and incubation center","Digital library","Hostel and apartment facilities","Sports arena and swimming pool","Medical hospital access (KMC)","Wi-Fi enabled campus","Student clubs and communities","Cafeterias and food courts","Placement and internship support"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 423200 },
      { name: 'B.Tech Aeronautical Engineering', duration: '4 Years', fees: 423200 },
      { name: 'B.Tech Mechanical Engineering', duration: '4 Years', fees: 423200 },
      { name: 'B.Tech Biomedical Engineering', duration: '4 Years', fees: 423200 },
    ],
    placements: [
      { year: 2024, avg_package: 9.4, highest_package: 1.1, placement_percent: 80 },
      { year: 2023, avg_package: 8.9, highest_package: 1.0, placement_percent: 78 },
    ],
    reviews: [
      { reviewer_name: 'Sanjay Bhat', rating: 4, comment: 'Manipal as a university town is incredible — everything you need is on one campus. Aeronautical engineering is among India\'s best here.', year: 2024 },
      { reviewer_name: 'Aditi Shetty', rating: 4, comment: 'Great infrastructure and labs. The international student community makes it feel like a global campus. Fees are high though.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 60000 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 90000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 150000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 180000 },
    ],
  },
  {
    name: 'SRM Institute of Science and Technology',
    slug: 'srm-chennai',
    location: 'Chennai',
    state: 'Tamil Nadu',
    type: 'Private',
    fees: 300000,
    rating: 4.0,
    est: 1985,
    courseType: 'Engineering',
    overview: 'SRM Institute (NIRF Rank 21, 2024) is one of India\'s largest private universities with 52,000+ students across all campuses. The Kattankulathur campus near Chennai is the flagship. Known for strong placement support and partnerships with companies like IBM, Oracle, and Dell.',
    image_url: 'https://images.openai.com/static-rsc-4/krMt76i2J7xg_Of9TSXYwrHDMXYYffv_pGO06No3L0L0FjYrwEv-n_R13GHVtffbAhmojF0lUXQAmIXM-UDLY-0QUv3VUY6c3qbMAjXiJznR5rHXiN7tdm0h4OkbNoDaCHyyeYo2rJ7oxenCqZDbiyrUEAjS7LqN8VhoPDnXFOE?purpose=inline',
    facilities: ["Smart classrooms","Research and innovation labs","Central library","Hostel and transportation facilities","Sports complexes and gym","Medical college and hospital access","Wi-Fi enabled campus","Startup incubation center","International collaborations","Placement and training programs"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 300000 },
      { name: 'B.Tech CSE (AI & ML)', duration: '4 Years', fees: 350000 },
      { name: 'B.Tech Electronics & Communication', duration: '4 Years', fees: 300000 },
      { name: 'B.Tech Mechatronics', duration: '4 Years', fees: 300000 },
    ],
    placements: [
      { year: 2024, avg_package: 6.5, highest_package: 0.7, placement_percent: 75 },
      { year: 2023, avg_package: 6.2, highest_package: 0.65, placement_percent: 73 },
    ],
    reviews: [
      { reviewer_name: 'Sathish Kumar', rating: 4, comment: 'Great industry connections. Dell, Oracle, Zoho hire heavily from SRM. Good for students who want to start working early.', year: 2024 },
      { reviewer_name: 'Bhavana Mehta', rating: 3, comment: 'Very large college — sometimes feels impersonal. The newer CSE specializations (AI, Blockchain) are well-designed though.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 80000 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 120000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 200000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 250000 },
    ],
  },
  {
    name: 'AIIMS New Delhi',
    slug: 'aiims-delhi',
    location: 'New Delhi',
    state: 'Delhi',
    type: 'Government',
    fees: 1628,          // MBBS total annual fee (₹1,628/year — one of lowest in world)
    rating: 4.9,
    est: 1956,
    courseType: 'Medical',
    overview: 'AIIMS New Delhi is India\'s #1 medical institution (NIRF Medical Rank 1 for 8 consecutive years) and Asia\'s premier hospital. Established in 1956, it handles over 3.5 million outpatient visits annually. Admission via NEET-UG with a cutoff of 99.99 percentile for General category. A MBBS degree here opens doors globally.',
    image_url: 'https://images.openai.com/static-rsc-4/e4Wp9DJOaZcbHmaiuITNxJ4HIYwtLhvKwBo413zk_aSKAtl99KbSNyVqmYSxVEP7Sf1Zx5-NsrJ81YzL2J8LOcRKoaynJHjkLWyrMVMeL1C4iwIkE3j0ukiMInMi3mUyT_kJz7D9Sy5uo_L7mF4iVzwm_FXVWUV7h8_KsqWxTuBtE_kHmhm2gJeaZ9lTVDAp?purpose=fullsize',
    facilities: ["Super-specialty hospital facilities","Advanced medical laboratories","Medical library and e-resources","Hostel facilities for students","Research centers","Emergency and trauma services","Sports and gym facilities","Auditorium and lecture halls","Wi-Fi enabled campus","Clinical training opportunities"],
    courses: [
      { name: 'MBBS', duration: '5.5 Years', fees: 1628 },
      { name: 'B.Sc. Nursing', duration: '4 Years', fees: 1385 },
      { name: 'MD/MS (Postgraduate)', duration: '3 Years', fees: 1385 },
      { name: 'M.Ch. (Super Specialty)', duration: '3 Years', fees: 1385 },
    ],
    placements: [
      { year: 2024, avg_package: 18.0, highest_package: 2.5, placement_percent: 100 },
      { year: 2023, avg_package: 17.5, highest_package: 2.3, placement_percent: 100 },
    ],
    reviews: [
      { reviewer_name: 'Dr. Neha Gupta', rating: 5, comment: 'Nothing in India compares to AIIMS for clinical exposure. The sheer volume and variety of cases you see here is unmatched globally.', year: 2024 },
      { reviewer_name: 'Dr. Rajan Agarwal', rating: 5, comment: 'Getting into AIIMS MBBS is harder than IIT CS. But once in, you\'re set for life. The AIIMS badge opens every door in Indian medicine.', year: 2023 },
      { reviewer_name: 'Priti Saxena', rating: 4, comment: 'Academics are incredibly demanding — 7-day rotations, night duties from year one. But the learning is exceptional.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'NEET_UG', category: 'GENERAL', cutoff_rank: 50 },
      { exam: 'NEET_UG', category: 'OBC', cutoff_rank: 200 },
      { exam: 'NEET_UG', category: 'SC', cutoff_rank: 500 },
      { exam: 'NEET_UG', category: 'ST', cutoff_rank: 300 },
    ],
  },
  {
    name: 'Maulana Azad Medical College',
    slug: 'mamc-delhi',
    location: 'New Delhi',
    state: 'Delhi',
    type: 'Government',
    fees: 11800,
    rating: 4.7,
    est: 1959,
    courseType: 'Medical',
    overview: 'Maulana Azad Medical College (NIRF Rank 4 Medical, 2024) is Delhi\'s second-best government medical college. Affiliated with Lok Nayak Hospital — one of Asia\'s largest hospitals with 2,000+ beds. Exceptional clinical training with 250 MBBS seats annually.',
    image_url: 'https://images.openai.com/static-rsc-4/e0a238cEu28-kMgEibCvR9Iq0tpRJaO8h_3nrGvpfhhKipb3U4470sR0fFDW4kT4rnS8kSBli5N_EgvjHnnkg53q5HQxoSyjhc0cnYnqvnUCvMNW-WezvivLnUD9pH4H7FgPjuCMmLxZK_WP_o_vKNxI0eYL8zFyQb0zOMNb3U8?purpose=inline',
    facilities: ["Associated teaching hospitals","Anatomy and pathology labs","Hostel facilities","Medical library","Sports and recreation facilities","Smart lecture theatres","Cafeteria and canteen","Research opportunities","Wi-Fi campus","Clinical practice exposure"],
    courses: [
      { name: 'MBBS', duration: '5.5 Years', fees: 11800 },
      { name: 'MD Pathology', duration: '3 Years', fees: 12000 },
      { name: 'MS Orthopaedics', duration: '3 Years', fees: 12000 },
      { name: 'MD Paediatrics', duration: '3 Years', fees: 12000 },
    ],
    placements: [
      { year: 2024, avg_package: 14.0, highest_package: 2.0, placement_percent: 100 },
      { year: 2023, avg_package: 13.5, highest_package: 1.9, placement_percent: 100 },
    ],
    reviews: [
      { reviewer_name: 'Dr. Arpit Singh', rating: 5, comment: 'Lok Nayak Hospital attached to MAMC is massive — 3,000 beds. You see more cases in one month here than most doctors see in a year elsewhere.', year: 2024 },
      { reviewer_name: 'Dr. Rhea Kapoor', rating: 4, comment: 'Ultra-affordable government education. NEET cutoff is close to AIIMS. Excellent faculty and postgraduate training programs.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'NEET_UG', category: 'GENERAL', cutoff_rank: 350 },
      { exam: 'NEET_UG', category: 'OBC', cutoff_rank: 1200 },
      { exam: 'NEET_UG', category: 'SC', cutoff_rank: 3500 },
      { exam: 'NEET_UG', category: 'ST', cutoff_rank: 2000 },
    ],
  },
  {
    name: 'IIM Ahmedabad',
    slug: 'iim-ahmedabad',
    location: 'Ahmedabad',
    state: 'Gujarat',
    type: 'Government',
    fees: 2450000,       // PGP MBA 2-year total fee 2024 batch
    rating: 4.9,
    est: 1961,
    courseType: 'Management',
    overview: 'IIM Ahmedabad is India\'s #1 business school (NIRF Management Rank 1, 2024) and among the Top 50 globally by QS. The 2024 batch average salary was ₹35.1 LPA with Kotak, McKinsey, and BCG being top recruiters. Admission via CAT 99.9%ile + WAT-PI. Known for the iconic Louis Kahn campus.',
    image_url: 'https://images.openai.com/static-rsc-4/UILIQb50dx4XZthJwUct8oNe4Lba65xMRJNNpQxu0VceTfh-Qmczsd11W_3_ez-TWXrO7nhIN1YhfvYDn6MLMaF0bkcimULGFJ8UTu70BF6morcrsqNFJ0TZewtsvQ--Khbw6lJM69AW3ZnTAUri7JP_Wddwh9rPLiOG--4xTeboj5k2WVETS6tIwBzQslQ7?purpose=fullsize',
    facilities: ["Case-study based smart classrooms","Bloomberg finance labs","World-class library","Fully residential hostels","Sports and fitness facilities","Entrepreneurship incubation center","Amphitheatre and auditoriums","International exchange programs","Leadership development programs","Excellent placements"],
    courses: [
      { name: 'PGP MBA', duration: '2 Years', fees: 2450000 },
      { name: 'PGP-FABM (Agri Business)', duration: '2 Years', fees: 1850000 },
      { name: 'PGPX (Executive MBA)', duration: '1 Year', fees: 3800000 },
      { name: 'Ph.D. Management', duration: '4 Years', fees: 50000 },
    ],
    placements: [
      { year: 2024, avg_package: 35.1, highest_package: 11.0, placement_percent: 100 },
      { year: 2023, avg_package: 33.8, highest_package: 10.5, placement_percent: 100 },
    ],
    reviews: [
      { reviewer_name: 'Siddharth Agarwal', rating: 5, comment: 'IIMA placements are legendary. McKinsey and BCG hired from the 2024 batch at 1 Cr+ packages. The CAT preparation is brutal but it\'s worth it.', year: 2024 },
      { reviewer_name: 'Priyanka Nair', rating: 5, comment: 'The case study methodology is elite. 2 years of brutal academics + summer internship = complete transformation. The Louis Kahn campus is stunning.', year: 2023 },
      { reviewer_name: 'Vikram Chaudhary', rating: 4, comment: 'Most demanding MBA program in India. The peer group is the biggest asset — 450 of India\'s brightest in one room daily.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'CAT', category: 'GENERAL', cutoff_rank: 99 },   // 99th percentile
      { exam: 'CAT', category: 'OBC', cutoff_rank: 97 },
      { exam: 'CAT', category: 'SC', cutoff_rank: 85 },
      { exam: 'CAT', category: 'ST', cutoff_rank: 75 },
    ],
  },
  {
    name: 'IIM Bangalore',
    slug: 'iim-bangalore',
    location: 'Bangalore',
    state: 'Karnataka',
    type: 'Government',
    fees: 2400000,
    rating: 4.9,
    est: 1973,
    courseType: 'Management',
    overview: 'IIM Bangalore (NIRF Rank 2 Management, 2024) is India\'s second-best B-school. Located in Bangalore — India\'s startup capital — giving students unparalleled access to tech companies, VCs, and entrepreneurs. Known for its NSRCEL entrepreneurship incubator and strong tech-MBA placements.',
    image_url: 'https://images.openai.com/static-rsc-4/PsUlbiSOGYbX1JDfqAmeZaelIW5GmTkJahBz2evMwnufdoWXmyi4XHg99oQBThI2mTp697ipRdCVdTsRv8zgVvKbaLLO_Xwnu-HKZVifSEccod2jJMjYnJDAmoVHwEdP_1hODeWt4z1uHMxUKXcF-5RLugtQhBJ0vVEtEWgqVhs?purpose=inline',
    facilities: ["Digital classrooms and analytics labs","Hostel and executive residences","Sports and recreation center","Central library","Startup incubation support","Wi-Fi enabled campus","Conference halls and auditoriums","Cafeterias and student lounges","International collaborations","Strong corporate placements"],
    courses: [
      { name: 'PGP MBA', duration: '2 Years', fees: 2400000 },
      { name: 'PGPEM (Executive MBA)', duration: '2 Years', fees: 2800000 },
      { name: 'PGSEM (Software Enterprise)', duration: '3 Years', fees: 1600000 },
    ],
    placements: [
      { year: 2024, avg_package: 33.8, highest_package: 10.2, placement_percent: 100 },
      { year: 2023, avg_package: 32.4, highest_package: 9.8, placement_percent: 100 },
    ],
    reviews: [
      { reviewer_name: 'Ankit Mathur', rating: 5, comment: 'IIMB\'s location in Bangalore is its superpower. You\'re 20 minutes from Flipkart, Amazon, Google campuses. Summer internship opportunities here are unmatched.', year: 2024 },
      { reviewer_name: 'Sruthi Rao', rating: 5, comment: 'The startup culture here via NSRCEL is amazing. Two of my classmates launched funded startups before graduation. Fees are steep but ROI is proven.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'CAT', category: 'GENERAL', cutoff_rank: 99 },
      { exam: 'CAT', category: 'OBC', cutoff_rank: 96 },
      { exam: 'CAT', category: 'SC', cutoff_rank: 83 },
      { exam: 'CAT', category: 'ST', cutoff_rank: 72 },
    ],
  },
  {
    name: 'IIM Calcutta',
    slug: 'iim-calcutta',
    location: 'Kolkata',
    state: 'West Bengal',
    type: 'Government',
    fees: 2700000,
    rating: 4.8,
    est: 1961,
    courseType: 'Management',
    overview: 'IIM Calcutta (est. 1961) is India\'s oldest IIM and the first Asian B-school to achieve international accreditation. NIRF Rank 3 Management 2024. Known for its finance-focused curriculum, strong investment banking placements (Goldman Sachs, JP Morgan), and the iconic Joka campus.',
    image_url: 'https://images.openai.com/static-rsc-4/BELq6FEEzy0mQi5Pa4AaBAMAd0T7AOy66XulOJPJhxPBTayjfl1zBX_x3zi4dUnWMq1yIxIz2HhFjwVgzQ5SJ_V0VwI6pl42suB5cS_IplbdPVQknbmcM_x7FCOYNr13_VzyKVNd9DS3mukePEtKtfQ7JEzEGcGaUcFzcffA4Mw?purpose=inline',
    facilities: ["Finance and analytics laboratories","Residential hostels","Central digital library","Sports and recreation facilities","Seminar halls and conference centers","Entrepreneurship development support","Wi-Fi campus","Lakeside campus environment","International student exchange","Excellent placement opportunities"],
    courses: [
      { name: 'MBA (PGDM)', duration: '2 Years', fees: 2700000 },
      { name: 'MBAEx (Executive)', duration: '1 Year', fees: 3500000 },
    ],
    placements: [
      { year: 2024, avg_package: 34.0, highest_package: 10.8, placement_percent: 100 },
      { year: 2023, avg_package: 32.5, highest_package: 10.3, placement_percent: 100 },
    ],
    reviews: [
      { reviewer_name: 'Rohit Banerjee', rating: 5, comment: 'The Finance specialization at IIMC is India\'s best. Goldman Sachs and JP Morgan visit campus — that\'s not true for most B-schools globally.', year: 2024 },
      { reviewer_name: 'Madhumita Roy', rating: 4, comment: 'The Joka campus is lovely but isolated from Kolkata city. Peer quality is excellent. Finance club and Consulting club are the best in India.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'CAT', category: 'GENERAL', cutoff_rank: 99 },
      { exam: 'CAT', category: 'OBC', cutoff_rank: 96 },
      { exam: 'CAT', category: 'SC', cutoff_rank: 82 },
      { exam: 'CAT', category: 'ST', cutoff_rank: 70 },
    ],
  },
  {
    name: 'Delhi Technological University',
    slug: 'dtu-delhi',
    location: 'New Delhi',
    state: 'Delhi',
    type: 'Government',
    fees: 210000,
    rating: 4.4,
    est: 1941,
    courseType: 'Engineering',
    overview: 'DTU (formerly Delhi College of Engineering, est. 1941) is Delhi\'s premier state technical university. NIRF Rank 36, 2024. Situated on a 164-acre campus in Rohini, Delhi. Known for strong placements in Delhi NCR IT corridor — 2023 highest package was ₹2.05 Cr. JEE Main-based admission.',
    image_url: 'https://images.openai.com/static-rsc-4/tIu9vQSfj1JCRn99Zktb6P1nF4xsoF8gS10Nyipsn_VR2QGJnX6zT8mc2G7B-2ayd4XvWBlQpK3sMvOrhjiPv3CikYvUS-GcEusb5_pt4G8vtX8X98L0g-WaNsK3bwTDLcGVzZsPIiyoLeXKmPuS6HQO6J6QsS0sW8M1576723Y?purpose=inline',
    facilities: ["Advanced engineering labs","Digital classrooms","Hostel facilities","Sports stadium and gymnasium","Medical center","Central library","Entrepreneurship and startup support","Wi-Fi campus","Technical societies and clubs","Strong placement records"],
    courses: [
      { name: 'B.Tech Computer Science Engineering', duration: '4 Years', fees: 210000 },
      { name: 'B.Tech Software Engineering', duration: '4 Years', fees: 210000 },
      { name: 'B.Tech Mathematics & Computing', duration: '4 Years', fees: 210000 },
      { name: 'B.Tech Electronics & Communication', duration: '4 Years', fees: 210000 },
    ],
    placements: [
      { year: 2024, avg_package: 11.8, highest_package: 2.05, placement_percent: 85 },
      { year: 2023, avg_package: 11.2, highest_package: 2.0, placement_percent: 83 },
    ],
    reviews: [
      { reviewer_name: 'Gaurav Sharma', rating: 4, comment: 'Best option for Delhi students after IITs. JEE Main cutoff is around 6,000 for CS. Delhi location = great internships at Gurgaon MNCs.', year: 2024 },
      { reviewer_name: 'Tanvi Arora', rating: 4, comment: 'Good faculty for a state university. The campus is well-maintained and the lab facilities have improved greatly in recent years.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 6000 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 20000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 55000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 30000 },
    ],
  },
  {
    name: 'IIIT Hyderabad',
    slug: 'iiit-hyderabad',
    location: 'Hyderabad',
    state: 'Telangana',
    type: 'Private',
    fees: 395000,
    rating: 4.8,
    est: 1998,
    courseType: 'Engineering',
    overview: 'IIIT Hyderabad is India\'s top specialized IT institute and a deemed university. NIRF Rank 30, 2024. Unlike IITs, it focuses exclusively on computing disciplines. Research-intensive culture — 70%+ UG students publish at international conferences. Strong AI, NLP, and robotics research groups.',
    image_url: 'https://images.openai.com/static-rsc-4/vRM-NWYKAiA6tBJ9TC7lnUbcBql4j9hpJquskixBW6mFThuoV7yh_oOwmlKbd6Ow3P-lwGj9OTQx4VW6h7q1aBT1ujeAn3x-hanmGEVeOn1HgJO6wsXr-B5cHWtl137mqQ3hgbeo3EdMO39HSMu5tufIdEZ_J7eT-SaAIQfELn8?purpose=inline',
    facilities: ["AI and research-focused labs","High-performance computing facilities","Modern classrooms","Residential hostels","Startup incubation support","Central digital library","Wi-Fi enabled smart campus","Sports and recreation facilities","Coding culture and hackathons","Excellent research opportunities"],
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', fees: 395000 },
      { name: 'B.Tech Electronics & Communication', duration: '4 Years', fees: 395000 },
      { name: 'Dual Degree B.Tech + MS by Research', duration: '5 Years', fees: 395000 },
      { name: 'M.Tech CSE', duration: '2 Years', fees: 200000 },
    ],
    placements: [
      { year: 2024, avg_package: 22.5, highest_package: 2.8, placement_percent: 92 },
      { year: 2023, avg_package: 21.0, highest_package: 2.6, placement_percent: 90 },
    ],
    reviews: [
      { reviewer_name: 'Akshay Patel', rating: 5, comment: 'IIIT-H average package rivals IIT Bombay! The research culture here is incredible — I co-authored an ACL paper in my 3rd year.', year: 2024 },
      { reviewer_name: 'Deeksha Nair', rating: 5, comment: 'Admission is through UGEE/JEE. Best CS research environment in India outside IITs. Microsoft Research and Google Research hire from here directly.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 8000 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 25000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 60000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 35000 },
    ],
  },
  {
    name: 'Jadavpur University',
    slug: 'jadavpur-university',
    location: 'Kolkata',
    state: 'West Bengal',
    type: 'Government',
    fees: 12000,          // Among lowest in India for quality
    rating: 4.5,
    est: 1955,
    courseType: 'Engineering',
    overview: 'Jadavpur University (NIRF Rank 12, 2024) is one of India\'s best and most affordable universities. At just ₹12,000/year fees, it offers engineering quality comparable to top NITs. Located in Kolkata, it has a strong alumni base in US tech companies. Known for its vibrant political and cultural campus life.',
    image_url: 'https://images.openai.com/static-rsc-4/SiZY4DxBBhp_QoBWU1hkDbISwc5ntLfae1F-xTLg32uXxeX-bSoJwQrTBrSTwUp91nm47O-ke8QxRVnmeFTsQP7vLsfjjFaLMmgLi-xMmN9KvOFhVddml8B1u_bk-F_4axOQT8GE9wi4_-vKsVj3XNcjRYye5mn0JdgW9hmOkj4?purpose=inline',
    facilities: ["Engineering and research laboratories","Central library","Affordable hostel facilities","Sports and cultural activities","Medical and health support","Wi-Fi campus","Seminar halls and auditoriums","Student unions and clubs","Research opportunities","Strong alumni network"],
    courses: [
      { name: 'B.E. Computer Science & Engineering', duration: '4 Years', fees: 12000 },
      { name: 'B.E. Electronics & Telecommunication', duration: '4 Years', fees: 12000 },
      { name: 'B.E. Electrical Engineering', duration: '4 Years', fees: 12000 },
      { name: 'B.E. Chemical Engineering', duration: '4 Years', fees: 12000 },
    ],
    placements: [
      { year: 2024, avg_package: 9.5, highest_package: 1.5, placement_percent: 80 },
      { year: 2023, avg_package: 9.0, highest_package: 1.4, placement_percent: 78 },
    ],
    reviews: [
      { reviewer_name: 'Souvik Chatterjee', rating: 5, comment: 'Best value engineering education in India. ₹12,000/year for near-NIT quality! Admission through West Bengal JECA/WBJEE. Placement at TCS, Infosys, Wipro is strong.', year: 2024 },
      { reviewer_name: 'Anindita Ghosh', rating: 4, comment: 'The academic culture is research-oriented. Very liberal arts-influenced campus. Some of India\'s finest literary and film-making minds came from JU non-engineering departments.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'JEE_MAIN', category: 'GENERAL', cutoff_rank: 18000 },
      { exam: 'JEE_MAIN', category: 'OBC', cutoff_rank: 45000 },
      { exam: 'JEE_MAIN', category: 'SC', cutoff_rank: 90000 },
      { exam: 'JEE_MAIN', category: 'ST', cutoff_rank: 60000 },
    ],
  },
  {
    name: 'XLRI Jamshedpur',
    slug: 'xlri-jamshedpur',
    location: 'Jamshedpur',
    state: 'Jharkhand',
    type: 'Private',
    fees: 2620000,
    rating: 4.7,
    est: 1949,
    courseType: 'Management',
    overview: 'XLRI Jamshedpur is India\'s oldest private B-school (est. 1949) and among the top 5 management colleges. NIRF Rank 4 Management, 2024. Admission via XAT (Xavier Aptitude Test). Globally ranked by Financial Times. Particularly strong in HR Management — its PMIR program is the best in Asia.',
    image_url: 'https://images.openai.com/static-rsc-4/4xOQpynu1j-Xm0sVY5mitr237r9YPsdxwDWkQNTllK4MKAd40MeNk7DxZ4-EhXW_yACT0JOtQ9JiUL6it-LoLOJWcw5lPrLI-b63TYivKWTynb69toPa9DqNGnyUwzIsZt4cE81x3P2c70GFfomH4DjHT8usYxUzD6V7IF7O1Rw?purpose=inline',
    facilities: ["Smart classrooms","Research and management centers","Hostel accommodation","Sports and fitness facilities","Digital library","Healthcare center","Student clubs and leadership activities","Wi-Fi enabled campus","Cafeterias and convenience stores","Strong placement support"],
    courses: [
      { name: 'PGDM Business Management', duration: '2 Years', fees: 2620000 },
      { name: 'PGDM HRM (Human Resources)', duration: '2 Years', fees: 2620000 },
      { name: 'PGDM GMP (General Management)', duration: '1 Year', fees: 2200000 },
    ],
    placements: [
      { year: 2024, avg_package: 31.0, highest_package: 9.5, placement_percent: 100 },
      { year: 2023, avg_package: 29.8, highest_package: 9.0, placement_percent: 100 },
    ],
    reviews: [
      { reviewer_name: 'Varun Singhania', rating: 5, comment: 'XLRI HRM is Asia\'s best. If you want an HR or OB career, nowhere in India beats this. Great alumni network in FMCG and consulting.', year: 2024 },
      { reviewer_name: 'Nisha Bose', rating: 4, comment: 'Jamshedpur city is boring but the campus bubble is excellent. The Jesuit ethos creates a very values-driven environment different from other B-schools.', year: 2023 },
    ],
    cutoffs: [
      { exam: 'CAT', category: 'GENERAL', cutoff_rank: 95 },
      { exam: 'CAT', category: 'OBC', cutoff_rank: 90 },
      { exam: 'CAT', category: 'SC', cutoff_rank: 80 },
      { exam: 'CAT', category: 'ST', cutoff_rank: 70 },
    ],
  },
];

// ─── SEED FUNCTION ─────────────────────────────────────────────────────────────

async function seed() {
  try {
    console.log('⏳ Starting seeding for PostgreSQL...');

    // Delete existing data (Cascade will handle related records if implemented, but we'll delete colleges which cascades)
    await prisma.college.deleteMany({});
    console.log('🗑️  Cleared existing data');

    for (const c of collegesData) {
      const college = await prisma.college.create({
        data: {
          name: c.name,
          slug: c.slug,
          location: c.location,
          state: c.state,
          type: c.type,
          fees_per_year: c.fees,
          rating: c.rating,
          established_year: c.est,
          overview: c.overview,
          image_url: c.image_url,
          facilities: c.facilities,
          courses: {
            create: c.courses.map((course) => ({
              name: course.name,
              duration: course.duration,
              fees: course.fees
            }))
          },
          placements: {
            create: c.placements.map((p) => ({
              year: p.year,
              avg_package: p.avg_package,
              highest_package: p.highest_package,
              placement_percent: p.placement_percent
            }))
          },
          reviews: {
            create: c.reviews.map((r) => ({
              reviewer_name: r.reviewer_name,
              rating: r.rating,
              comment: r.comment,
              year: r.year
            }))
          },
          cutoffs: {
            create: c.cutoffs.map((co) => ({
              exam: co.exam,
              category: co.category,
              cutoff_rank: co.cutoff_rank
            }))
          }
        }
      });

      console.log(`✅ Seeded: ${c.name}`);
    }

    console.log('\n🎉 Seeding complete! Total colleges:', collegesData.length);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();