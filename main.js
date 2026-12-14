/* =========================================================
   WalkTheCampus - Campus Data & Visit Counter (main.js)
   ========================================================= */

const CAMPUS_LOCATIONS = [
  {
    id: "entrance",
    number: "01",
    name: "Air University Entrance",
    category: "Entrance",
    image: "images/entrance.jpg",
    nearby: "Admission & Registration Block",
    mapX: 82,
    mapY: 94,
    forward: "admission",
    left: "admin",
    right: null,
    back: null,
    shortDesc: "The main gateway of Air University Islamabad (Sector E-9), welcoming students, faculty, and visitors.",
    fullDesc: "Located along the southern boulevard in Sector E-9, the Air University Entrance serves as the primary access point to campus with security clearance, visitor registration, and direct pathways to all academic and administrative blocks.",
    facilities: [
      "24/7 Campus Security & Visitor Gate",
      "Pedestrian & Vehicle Entry Lanes",
      "Shuttle & Drop-Off Point",
      "Campus Directional Signage"
    ]
  },
  {
    id: "admission",
    number: "02",
    name: "Admission & Registration Block",
    category: "Administration",
    image: "images/admission.jpg",
    nearby: "Central Library & Auditorium",
    mapX: 89,
    mapY: 75,
    forward: "library",
    left: "iaa",
    right: null,
    back: "entrance",
    shortDesc: "Dedicated student facilitation hub handling admissions, course registration, and academic records.",
    fullDesc: "Situated right inside the Air University Entrance, the Admission & Registration Block assists prospective and current students with entry tests, merit lists, semester registration, fee verification, and official transcripts.",
    facilities: [
      "Admissions & Entry Test Information Desk",
      "Semester Course Registration Counters",
      "Student Facilitation & Fee Verification",
      "Registrar & Academic Records Office"
    ]
  },
  {
    id: "library",
    number: "03",
    name: "Central Library & Auditorium",
    category: "Facilities",
    image: "images/library.jpg",
    nearby: "Main Café & IAA",
    mapX: 83,
    mapY: 62,
    forward: "main_cafe",
    left: "iaa",
    right: "admission",
    back: "admission",
    shortDesc: "Multi-floor academic library and flagship auditorium complex for study, research, and university events.",
    fullDesc: "Housed together in a landmark complex on the east side of campus, the Central Library & Auditorium combines quiet reading halls, HEC digital journal access, and thesis archives with a tiered auditorium for convocations and conferences.",
    facilities: [
      "Silent Reading & Reference Halls",
      "HEC Digital Library & E-Journal Terminals",
      "Tiered Main Auditorium & Stage",
      "Group Study & Seminar Rooms"
    ]
  },
  {
    id: "main_cafe",
    number: "04",
    name: "Main Café",
    category: "Student Life",
    image: "images/main_cafe.jpg",
    nearby: "Central Library & Fazaia Medical College",
    mapX: 88,
    mapY: 48,
    forward: "fmc",
    left: "iaa",
    right: null,
    back: "library",
    shortDesc: "Primary campus dining hall serving hot meals, snacks, tea, and refreshments throughout the day.",
    fullDesc: "Located beside the Central Library & Auditorium, the Main Café offers spacious indoor seating, freshly cooked lunches, fast food, and hot beverages for students and faculty between lectures.",
    facilities: [
      "Hot Meals & Express Food Counters",
      "Tea, Coffee & Fresh Juice Bar",
      "Large Indoor Dining Hall",
      "Adjacent Parking Access"
    ]
  },
  {
    id: "iaa",
    number: "05",
    name: "IAA (Institute of Avionics & Aeronautics)",
    category: "Academic",
    image: "images/iaa.jpg",
    nearby: "Campus Café & Huts",
    mapX: 68,
    mapY: 66,
    forward: "campus_cafe",
    left: "admin",
    right: "library",
    back: "admission",
    shortDesc: "Circular landmark academic building dedicated to Avionics, Aerospace, and Aeronautics engineering.",
    fullDesc: "The Institute of Avionics & Aeronautics (IAA) features specialized aerospace simulation labs, propulsion and aerodynamics facilities, smart lecture rooms, and research centers.",
    facilities: [
      "Avionics & Flight Simulation Labs",
      "Aerodynamics & Propulsion Research Wings",
      "Smart Multimedia Lecture Halls",
      "Aerospace Faculty & Research Offices"
    ]
  },
  {
    id: "campus_cafe",
    number: "06",
    name: "Campus Café & Huts",
    category: "Student Life",
    image: "images/campus_cafe.jpg",
    nearby: "Administration Block & NCSA",
    mapX: 50,
    mapY: 54,
    forward: "ncsa",
    left: "admin",
    right: "iaa",
    back: "admin",
    shortDesc: "Scenic open-air garden huts and outdoor café nestled in the central green belt of campus.",
    fullDesc: "Surrounded by lush trees and shaded walkways between the Administration Block, NCSA, and IAA, the Campus Café & Huts is the favorite outdoor hangout for chai, snacks, and group discussions.",
    facilities: [
      "Shaded Thatched Garden Huts",
      "Outdoor Snack & Chai Kiosk",
      "Tree-Lined Green Courtyard",
      "Central Wi-Fi Coverage"
    ]
  },
  {
    id: "admin",
    number: "07",
    name: "Administration Block",
    category: "Administration",
    image: "images/admin.jpg",
    nearby: "Central Lawn & Campus Café & Huts",
    mapX: 37,
    mapY: 62,
    forward: "b_block",
    left: "sports_complex",
    right: "campus_cafe",
    back: "entrance",
    shortDesc: "Central university headquarters overlooking the main green lawn, housing Rectorate and core offices.",
    fullDesc: "Positioned directly behind the expansive central lawn, the Administration Block houses the Vice Chancellor's secretariat, Dean offices, finance department, and central governance.",
    facilities: [
      "Vice Chancellor & Rectorate Secretariat",
      "Overlooking the Central Green Lawn",
      "Finance & Administration Offices",
      "Conference & Executive Meeting Rooms"
    ]
  },
  {
    id: "sports_complex",
    number: "08",
    name: "Sports Complex",
    category: "Student Life",
    image: "images/sports_complex.jpg",
    nearby: "FCAI & A Block",
    mapX: 21,
    mapY: 82,
    forward: "a_block",
    left: "fcai",
    right: "admin",
    back: null,
    shortDesc: "Outdoor athletic hub featuring a green turf futsal pitch and full-size basketball court.",
    fullDesc: "Located on the southwest corner of campus next to FCAI and the central lawn, the Sports Complex hosts inter-departmental futsal tournaments, basketball matches, and evening student recreation.",
    facilities: [
      "Artificial Turf Futsal Pitch",
      "Full-Court Outdoor Basketball Arena",
      "Floodlit Evening Play Area",
      "Student Sports Society Equipment Hub"
    ]
  },
  {
    id: "fcai",
    number: "09",
    name: "FCAI (Faculty of Computing & AI)",
    category: "Academic",
    image: "images/fcai.jpg",
    nearby: "A Block & Sports Complex",
    mapX: 10,
    mapY: 56,
    forward: "a_block",
    left: null,
    right: "sports_complex",
    back: "sports_complex",
    shortDesc: "Dedicated computing complex for Computer Science, Artificial Intelligence, Cyber Security, and Data Science.",
    fullDesc: "The Faculty of Computing & AI (FCAI) on the western wing houses high-performance computing clusters, AI & robotics labs, software engineering studios, and smart classrooms.",
    facilities: [
      "High-Performance AI & GPU Labs",
      "Cyber Security & Software Engineering Labs",
      "Smart Lecture Rooms & Seminar Halls",
      "FCAI Faculty & FYP Supervision Cabins"
    ]
  },
  {
    id: "a_block",
    number: "10",
    name: "A Block (Computing & Engineering)",
    category: "Academic",
    image: "images/a_block.jpg",
    nearby: "FCAI, B Block & Sports Complex",
    mapX: 25,
    mapY: 48,
    forward: "b_block",
    left: "fcai",
    right: "admin",
    back: "sports_complex",
    shortDesc: "Solar-equipped academic wing shared by Computing and Engineering departments.",
    fullDesc: "Situated between FCAI, B Block, and the Sports Complex, A Block provides spacious lecture halls, electronics and programming laboratories, and faculty offices.",
    facilities: [
      "Computing & Electronics Laboratories",
      "Tiered Multimedia Classrooms",
      "Rooftop Solar Power Array",
      "Departmental Faculty Offices"
    ]
  },
  {
    id: "b_block",
    number: "11",
    name: "B Block (Engineering Block)",
    category: "Academic",
    image: "images/b_block.jpg",
    nearby: "NCSA & A Block",
    mapX: 37,
    mapY: 30,
    forward: "ncsa",
    left: "a_block",
    right: "campus_cafe",
    back: "admin",
    shortDesc: "Core engineering academic complex housing Electrical, Mechanical, and Mechatronics facilities.",
    fullDesc: "B Block (Engineering Block) features specialized workshops, power systems labs, control and automation rooms, and engineering design studios.",
    facilities: [
      "Electrical & Power Systems Labs",
      "Mechanical & Mechatronics Workshops",
      "CAD & Engineering Design Studios",
      "Faculty Consultation & Research Rooms"
    ]
  },
  {
    id: "ncsa",
    number: "12",
    name: "NCSA",
    category: "Academic",
    image: "images/ncsa.jpg",
    nearby: "B Block & Fazaia Medical College",
    mapX: 50,
    mapY: 23,
    forward: "fmc",
    left: "b_block",
    right: "campus_cafe",
    back: "campus_cafe",
    shortDesc: "National Center for Cyber Security & Aerospace research and advanced technical laboratories.",
    fullDesc: "Positioned at the northern center of campus between B Block and Fazaia Medical College, NCSA conducts national-level R&D in cyber defense, satellite systems, and secure communications.",
    facilities: [
      "Cyber Defense & Forensics Research Labs",
      "Satellite & Aerospace Systems Wing",
      "Secure Testing & Simulation Facilities",
      "Postgraduate Research & Innovation Center"
    ]
  },
  {
    id: "fmc",
    number: "13",
    name: "Fazaia Medical College (FMC)",
    category: "Academic",
    image: "images/fmc.jpg",
    nearby: "NCSA & Main Café",
    mapX: 65,
    mapY: 29,
    forward: "main_cafe",
    left: "ncsa",
    right: null,
    back: "ncsa",
    shortDesc: "Prominent medical sciences complex housing lecture theaters, anatomy museums, and clinical labs.",
    fullDesc: "Fazaia Medical College (FMC) occupies the northeast sector of the campus, providing modern medical lecture halls, pathology and physiology laboratories, and medical library facilities.",
    facilities: [
      "Medical Sciences Lecture Theaters",
      "Anatomy, Pathology & Physiology Labs",
      "Clinical Skills & Simulation Center",
      "FMC Medical Library & Faculty Wing"
    ]
  }
];

/* Visit Counter using localStorage */
function getVisitedLocations() {
  try {
    return JSON.parse(localStorage.getItem("wtc_visited")) || ["entrance"];
  } catch (e) {
    return ["entrance"];
  }
}

function markLocationVisited(locationId) {
  const visited = getVisitedLocations();
  if (!visited.includes(locationId)) {
    visited.push(locationId);
    localStorage.setItem("wtc_visited", JSON.stringify(visited));
  }
  updateNavbarCounter();
  return visited;
}

function updateNavbarCounter() {
  const badge = document.getElementById("navVisitCounter");
  if (badge) {
    const visited = getVisitedLocations();
    badge.textContent = `Discovered: ${visited.length} / ${CAMPUS_LOCATIONS.length}`;
  }
}

document.addEventListener("DOMContentLoaded", updateNavbarCounter);
