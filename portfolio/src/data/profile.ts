// All content below is extracted verbatim/derived from the two source PDFs
// (resume + LinkedIn export). Nothing here is invented.

export const personal = {
  name: "Mahesh Shantappa Madar",
  displayName: "Mahesh Madar",
  titles: [
    "Aspiring SDE",
    "Backend & Cloud Engineer",
    "Android · Kotlin Developer",
    "IoT Systems Builder",
    "Published Researcher",
  ],
  tagline:
    "Java · AWS · Kotlin · Android | Cloud + Backend + IoT Systems | Published Researcher | BMS College of Engineering '26",
  summary:
    "Final-year Information Science Engineer at BMS College of Engineering, Bengaluru, with hands-on experience across backend development, cloud infrastructure, Android applications, and IoT systems. Currently strengthening DSA (Arrays, Trees, Graphs, DP, Binary Search) and Spring Boot backend architecture for product company interviews. Open to Software Engineer, Backend Engineer, and Full Stack Developer roles — Bengaluru or remote.",
  location: "Bengaluru, Karnataka, India",
  email: "maheshshantappa.madar@gmail.com",
  academicEmail: "maheshshantappa.is23@bmsce.ac.in",
  phone: "+91 7204755023",
  linkedin: "https://www.linkedin.com/in/mahesh-madar-4b0987376",
  github: "https://github.com/maheshshantappais23-art",
  resumeFile: "/Mahesh_Madar_Resume.pdf",
};

export const stats = [
  { label: "Years to graduation", value: "2026", suffix: "" },
  { label: "Internships completed", value: "3", suffix: "" },
  { label: "AWS internship hours", value: "640", suffix: "hrs" },
  { label: "Published paper", value: "1", suffix: "" },
];

export const education = [
  {
    institution: "BMS College of Engineering",
    location: "Bengaluru, Karnataka",
    degree: "B.E. in Information Science and Engineering",
    performance: "CGPA: 6.35",
    duration: "Aug 2023 – Jul 2026",
    coursework: [
      "Operating Systems",
      "Data Structures and Algorithms",
      "Computer Networks",
      "Object-Oriented Concepts",
      "Database Management Systems",
    ],
  },
  {
    institution: "Jain Polytechnic",
    location: "Belagavi, Karnataka",
    degree: "Diploma in Computer Science Engineering",
    performance: "CGPA: 8.85",
    duration: "Aug 2020 – Aug 2023",
    coursework: [],
  },
];

export const experience = [
  {
    role: "Java Full Stack Development Intern",
    company: "KodNest Technologies Pvt. Ltd.",
    location: "Remote",
    duration: "Feb 2026 – May 2026",
    bullets: [
      "Completed a structured 16-week Java Full Stack training program covering Core Java, OOP, and DSA, delivering 12+ hands-on assignments across industry-aligned modules with a 95% on-time completion rate.",
      "Developed backend modules implementing collections, exception handling, multithreading, and RESTful API design principles, resolving 20+ coding challenges that reinforced production-ready Java fundamentals.",
      "Strengthened SQL query design and database normalization skills through 10+ applied exercises in MySQL, directly supporting 2 full-stack projects built during the internship.",
    ],
    tech: ["Java", "OOP", "Multithreading", "REST APIs", "MySQL"],
  },
  {
    role: "Full Stack Development Intern",
    company: "InLighnX Global Pvt Ltd (InLighn Tech)",
    location: "Remote",
    duration: "Sep 2025 – Oct 2025",
    bullets: [
      "Developed a responsive Interactive Quiz Application using HTML, CSS, and JavaScript.",
      "Improved front-end design, interactivity, and user experience.",
      "Strengthened skills in web development and UI/UX design.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "UI/UX"],
  },
  {
    role: "Cloud Computing Intern",
    company: "EyeSec Cyber Security Solutions Pvt. Ltd.",
    location: "Belagavi",
    duration: "Mar 2023 – Jun 2023",
    bullets: [
      "Provisioned and managed AWS infrastructure using EC2, S3, and Lambda across 3+ cloud workloads, reducing manual deployment steps by approximately 40% through reusable configuration scripts.",
      "Designed and enforced least-privilege IAM roles and access policies across 5+ AWS services, achieving 100% compliant resource-level access control and eliminating unauthorized permission overlap.",
      "Applied cloud deployment models, virtualization concepts, and AWS security best practices to 2 internal projects, producing documentation later referenced by the next intern cohort.",
      "Completed a 640-hour Cloud Computing Internship aligned with the DTE Bangalore Diploma curriculum, recognized for dedication and hard work.",
    ],
    tech: ["AWS EC2", "AWS S3", "AWS Lambda", "IAM", "Cloud Security"],
  },
];

export const projects = [
  {
    title: "Deepfake Detection & Verification Platform",
    description:
      "A full-stack platform that automates detection of manipulated images and videos, reducing manual content-verification effort by an estimated 80%.",
    features: [
      "Model-agnostic detection engine using Error Level Analysis and noise-consistency forensics, built for direct upgrade to a fine-tuned EfficientNet CNN with zero API or schema changes",
      "Video analysis pipeline using OpenCV to sample frames at ~1 fps and aggregate predictions via majority voting",
      "4 REST API endpoints with per-request processing time bounded via capped frame sampling regardless of video length",
      "Real-time admin dashboard surfacing fake-rate analytics across all submissions",
    ],
    tech: ["FastAPI", "OpenCV", "SQLite", "REST APIs", "Python"],
    github: "https://github.com/maheshshantappais23-art/DEEPFAKE",
    demo: null,
  },
  {
    title: "Smart Air Quality Monitoring System",
    description:
      "A decentralized IoT air quality monitoring system cutting hardware deployment cost by over 70% compared to centralized monitoring stations.",
    features: [
      "MQ135, MQ7, and DHT11 sensors integrated with NodeMCU ESP8266",
      "3-layer architecture (sensing, processing, cloud visualization) transmitting real-time pollutant data over Wi-Fi to a ThingSpeak dashboard",
      "Threshold-based voice and buzzer alerts auto-triggering within 2 seconds when CO or NH3 levels exceeded safety limits",
      "Validated across 4 real-world environments (college campus, canteen, lab, outdoor); data pipeline structured to support Random Forest and SVR models achieving 90%+ trend-prediction accuracy in offline experiments",
    ],
    tech: ["NodeMCU ESP8266", "MQ135", "DHT11", "ThingSpeak", "Python/ML"],
    github: null,
    demo: null,
  },
];

export const skillCategories = [
  {
    category: "Languages",
    skills: ["Java", "Python", "JavaScript", "Kotlin", "SQL"],
  },
  {
    category: "Backend & APIs",
    skills: ["FastAPI", "REST APIs", "Node.js", "System Design", "CI/CD"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS EC2", "AWS S3", "AWS Lambda", "IAM", "Docker", "Git", "GitHub", "Linux"],
  },
  {
    category: "Mobile & IoT",
    skills: ["Android SDK", "IoT Systems", "MQTT", "NodeMCU"],
  },
  {
    category: "Data & Databases",
    skills: ["MySQL", "SQLite", "Data Structures & Algorithms"],
  },
  {
    category: "Tools",
    skills: ["VS Code", "Android Studio", "API Integration", "Cloud Infrastructure"],
  },
];

export const softSkills = [
  "Clear communication",
  "Collaborative teamwork",
  "Effective presentations",
];

export const publication = {
  title: "AI Applications of Drones",
  venue: "Journal of Technology, Vol. 13, Issue 1, Jan 2025",
};

export const certifications = [
  {
    name: "Learn Java Programming: Beginner to Master",
    issuer: "Udemy",
  },
  {
    name: "Cloud Computing and AWS Applications Certification",
    issuer: "EyeSec Cyber Security Solutions",
  },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
  },
  {
    name: "Tata – GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata (via Forage)",
  },
  {
    name: "Career Essentials in Data Analysis",
    issuer: "Microsoft & LinkedIn",
  },
  {
    name: "Applications & Use Cases",
    issuer: "Professional Certification",
  },
];

export const achievements = [
  {
    title: "Published Researcher",
    detail: "Authored \u201cAI Applications of Drones\u201d, published in the Journal of Technology, Vol. 13, Issue 1, Jan 2025.",
  },
  {
    title: "640 Hours of Cloud Internship Experience",
    detail: "Completed a 640-hour AWS Cloud Computing internship at EyeSec Cyber Security Solutions, recognized for dedication and hard work.",
  },
  {
    title: "95% On-Time Delivery",
    detail: "Delivered 12+ hands-on assignments across a 16-week Java Full Stack program at KodNest Technologies with a 95% on-time completion rate.",
  },
  {
    title: "100% Compliant IAM Design",
    detail: "Designed least-privilege IAM roles across 5+ AWS services, achieving 100% compliant resource-level access control.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
