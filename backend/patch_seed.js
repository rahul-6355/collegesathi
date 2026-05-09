const fs = require('fs');

const seedFile = './src/seed.js';
let content = fs.readFileSync(seedFile, 'utf8');

const facilitiesData = {
  'IIT Bombay': [
    "Advanced research laboratories",
    "IITB Central Library",
    "Hostel facilities with mess",
    "Sports complex, swimming pool, gym",
    "Startup incubation center (SINE)",
    "Wi-Fi enabled smart campus",
    "Auditorium and seminar halls",
    "Medical center and ambulance services",
    "Tech clubs and cultural festivals",
    "Strong placement and internship support"
  ],
  'IIT Delhi': [
    "Smart classrooms and innovation labs",
    "Central library and digital resources",
    "Hostel accommodation",
    "Indoor and outdoor sports facilities",
    "High-speed campus Wi-Fi",
    "Medical and counseling center",
    "Incubation and startup support",
    "Cafeterias and food courts",
    "Research parks and centers",
    "Placement and training cell"
  ],
  'IIT Madras': [
    "Research park and innovation hub",
    "Large green residential campus",
    "Modern laboratories",
    "Central library with e-journals",
    "Sports stadium and gymnasium",
    "Hostel and dining facilities",
    "Healthcare center",
    "Entrepreneurship cell",
    "Shuttle and transport services",
    "Strong coding and technical culture"
  ],
  'IIT Kanpur': [
    "Supercomputing and research labs",
    "Flight laboratory and advanced facilities",
    "Central library",
    "Residential hostels",
    "Olympic-size swimming pool",
    "Sports and recreation clubs",
    "Wi-Fi enabled campus",
    "Health center and counseling",
    "Startup incubation facilities",
    "Excellent placements"
  ],
  'IIT Kharagpur': [
    "One of India’s largest campuses",
    "Advanced engineering labs",
    "Central library",
    "Multiple hostels and guest houses",
    "Sports stadium and gym",
    "Technology incubation center",
    "Medical hospital inside campus",
    "Railway reservation and banking facilities",
    "Smart classrooms",
    "Placement and career development center"
  ],
  'NIT Trichy': [
    "Digital classrooms and labs",
    "Central library and research journals",
    "Hostel accommodation",
    "Sports complex and gym",
    "Medical center",
    "Cafeterias and shopping complex",
    "High-speed Wi-Fi",
    "Innovation and entrepreneurship center",
    "Placement training programs",
    "Technical and cultural clubs"
  ],
  'NIT Surathkal': [
    "Beach-side campus",
    "Advanced computer and engineering labs",
    "Central library",
    "Hostel facilities",
    "Sports grounds and fitness center",
    "Medical facilities",
    "Wi-Fi enabled campus",
    "Innovation and startup support",
    "Auditorium and seminar halls",
    "Strong placements in tech companies"
  ],
  'NIT Warangal': [
    "Research and development labs",
    "Smart classrooms",
    "Central library",
    "Hostel and mess facilities",
    "Sports and recreation center",
    "Health center",
    "Wi-Fi enabled campus",
    "Entrepreneurship development cell",
    "Coding clubs and hackathons",
    "Placement support"
  ],
  'BITS Pilani': [
    "Practice School internship program",
    "Modern laboratories",
    "Digital library",
    "Fully residential campus",
    "Sports complexes",
    "Startup and innovation center",
    "Medical center",
    "High-speed internet access",
    "Student activity center",
    "International collaborations"
  ],
  'VIT Vellore': [
    "Smart classrooms and digital campus",
    "Large hostel facilities",
    "Fully Wi-Fi enabled campus",
    "Research labs and innovation centers",
    "International student exchange programs",
    "Sports complexes and gym",
    "Medical and emergency services",
    "Cafeterias and shopping areas",
    "Placement training and coding support",
    "Cultural and technical festivals"
  ],
  'Manipal Institute of Technology': [
    "Modern engineering laboratories",
    "Innovation and incubation center",
    "Digital library",
    "Hostel and apartment facilities",
    "Sports arena and swimming pool",
    "Medical hospital access (KMC)",
    "Wi-Fi enabled campus",
    "Student clubs and communities",
    "Cafeterias and food courts",
    "Placement and internship support"
  ],
  'SRM Institute of Science and Technology': [
    "Smart classrooms",
    "Research and innovation labs",
    "Central library",
    "Hostel and transportation facilities",
    "Sports complexes and gym",
    "Medical college and hospital access",
    "Wi-Fi enabled campus",
    "Startup incubation center",
    "International collaborations",
    "Placement and training programs"
  ],
  'Delhi Technological University': [
    "Advanced engineering labs",
    "Digital classrooms",
    "Hostel facilities",
    "Sports stadium and gymnasium",
    "Medical center",
    "Central library",
    "Entrepreneurship and startup support",
    "Wi-Fi campus",
    "Technical societies and clubs",
    "Strong placement records"
  ],
  'IIIT Hyderabad': [
    "AI and research-focused labs",
    "High-performance computing facilities",
    "Modern classrooms",
    "Residential hostels",
    "Startup incubation support",
    "Central digital library",
    "Wi-Fi enabled smart campus",
    "Sports and recreation facilities",
    "Coding culture and hackathons",
    "Excellent research opportunities"
  ],
  'Jadavpur University': [
    "Engineering and research laboratories",
    "Central library",
    "Affordable hostel facilities",
    "Sports and cultural activities",
    "Medical and health support",
    "Wi-Fi campus",
    "Seminar halls and auditoriums",
    "Student unions and clubs",
    "Research opportunities",
    "Strong alumni network"
  ],
  'AIIMS New Delhi': [
    "Super-specialty hospital facilities",
    "Advanced medical laboratories",
    "Medical library and e-resources",
    "Hostel facilities for students",
    "Research centers",
    "Emergency and trauma services",
    "Sports and gym facilities",
    "Auditorium and lecture halls",
    "Wi-Fi enabled campus",
    "Clinical training opportunities"
  ],
  'Maulana Azad Medical College': [
    "Associated teaching hospitals",
    "Anatomy and pathology labs",
    "Hostel facilities",
    "Medical library",
    "Sports and recreation facilities",
    "Smart lecture theatres",
    "Cafeteria and canteen",
    "Research opportunities",
    "Wi-Fi campus",
    "Clinical practice exposure"
  ],
  'IIM Ahmedabad': [
    "Case-study based smart classrooms",
    "Bloomberg finance labs",
    "World-class library",
    "Fully residential hostels",
    "Sports and fitness facilities",
    "Entrepreneurship incubation center",
    "Amphitheatre and auditoriums",
    "International exchange programs",
    "Leadership development programs",
    "Excellent placements"
  ],
  'IIM Bangalore': [
    "Digital classrooms and analytics labs",
    "Hostel and executive residences",
    "Sports and recreation center",
    "Central library",
    "Startup incubation support",
    "Wi-Fi enabled campus",
    "Conference halls and auditoriums",
    "Cafeterias and student lounges",
    "International collaborations",
    "Strong corporate placements"
  ],
  'IIM Calcutta': [
    "Finance and analytics laboratories",
    "Residential hostels",
    "Central digital library",
    "Sports and recreation facilities",
    "Seminar halls and conference centers",
    "Entrepreneurship development support",
    "Wi-Fi campus",
    "Lakeside campus environment",
    "International student exchange",
    "Excellent placement opportunities"
  ],
  'XLRI Jamshedpur': [
    "Smart classrooms",
    "Research and management centers",
    "Hostel accommodation",
    "Sports and fitness facilities",
    "Digital library",
    "Healthcare center",
    "Student clubs and leadership activities",
    "Wi-Fi enabled campus",
    "Cafeterias and convenience stores",
    "Strong placement support"
  ]
};

// 1. Inject facilities array into each college object
for (const [name, facilities] of Object.entries(facilitiesData)) {
  const regex = new RegExp(`name:\\s*'${name}',[\\s\\S]*?image_url:\\s*'.*?',`, 'g');
  content = content.replace(regex, (match) => {
    return `${match}\n    facilities: ${JSON.stringify(facilities)},`;
  });
}

// 2. Add facilities: c.facilities to prisma.college.create
content = content.replace(
  'image_url: c.image_url,',
  'image_url: c.image_url,\n          facilities: c.facilities,'
);

fs.writeFileSync(seedFile, content, 'utf8');
console.log('Seed file patched successfully!');
