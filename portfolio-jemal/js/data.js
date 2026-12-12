window.SITE = {
  person: {
    name: "Jemal Cordero",
    initials: "JC",
    title: "IT Support Specialist",
    roles: ["IT Support Specialist", "Systems Troubleshooter", "Networking Enthusiast"],
    tagline: "I keep systems running and turn messy IT problems into reliable, documented solutions.",
    location: "Bacoor, Calabarzon, Philippines",
    availability: "Open to opportunities",
    focus: "IT support, systems, and Trounbleshooting",
    interests: "Automation, networking, and Troubleshooting",
    bio: [
      "21 years old. Anime enthusiast 🍥, court regular 🏀, and always online for a game 🎮. When I'm not studying or working, you'll find me catching the latest episode, playing hoops, or grinding in an online match.",
      "My strongest work is in Windows support, Active Directory, networking, and light automation. I am currently building toward cloud engineering and infrastructure."
    ],
    photo: "image/me.jpg",
    photoAlt: "Portrait of Jemal Cordero"
  },
  links: {
    email: "jemalcordero11@gmail.com",
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
    resume: "file/resume.pdf"
  },
  contact: {
    heading: "Have a system that needs care?",
    text: "I am open to support, infrastructure, and junior cloud roles. Send a message and I will reply within two business days.",
    formEndpoint: ""
  },
  skills: [
    { category: "Programming", items: ["Python", "JavaScript", "Bash", "PowerShell"] },
    { category: "Web development", items: ["HTML", "CSS", "React", "Node.js"] },
    { category: "Databases", items: ["MySQL", "PostgreSQL", "SQLite"] },
    { category: "Cloud & DevOps", items: ["AWS", "Docker", "GitHub Actions", "Linux"] },
    { category: "Networking", items: ["TCP/IP", "DNS", "VLANs", "Cisco Packet Tracer"] },
    { category: "Tools & platforms", items: ["Git", "VS Code", "Jira", "Microsoft 365"] }
  ],
  projects: [
    {
      title: "ABC PetClinic Scheduling System",
      description: "A web app that books appointments and sends SMS reminders.",
      technologies: ["PHP", "MySQL", "SMS API"],
      liveUrl: "",
      githubUrl: "",
      featured: true,
      details: {
        problem: "Walk-in queues were long and no-shows were frequent.",
        role: "Lead developer: requirements, database design, and implementation.",
        approach: "Three-tier web app with a relational schema and a scheduled reminder job.",
        features: ["Online booking", "SMS reminders", "Admin calendar"],
        challenges: "Overlapping slots caused double bookings. Fixed with transactional slot locking.",
        results: "Add measurable impact here, such as fewer no-shows or shorter queues.",
        screenshots: [ {src: "image/abc.jpg", alt: "Appointment booking screen"}]
      }
    },
    {
      title: "PIZZA ORDERING SYSTEM",
      description: "A dashboard for customer to place order and customization of pizza.",
      technologies: ["Python", "Docker", "Grafana"],
      liveUrl: "",
      githubUrl: "",
      featured: true,
      details: {
        problem: "No visibility into failures on self-hosted services.",
        role: "Designed and built it solo.",
        approach: "Containerized collectors push metrics to Grafana with alert rules.",
        features: ["POS", "Customization", "Order tracking"],
        challenges: "Fixed with thresholds and retry windows.",
        results: "Faster order processing and fewer failed orders.",
        screenshots: [ {src: "image/pizza.jpg", alt: "Pizza ordering dashboard"} ]
      }
    },
    {
      title: "WireFrame Network Redesign",
      description: "Redesigned a flat network into VLANs for better security and performance.",
      technologies: ["Cisco", "VLAN", "Documentation"],
      liveUrl: "",
      githubUrl: "",
      featured: true,
      details: {
        problem: "A flat network exposed every device to every other device.",
        role: "Network designer and documenter.",
        approach: "Separated staff, guest, and server traffic into VLANs.",
        features: ["Easy to Prototype", "High-fidelity", "Clear Documentation"],
        challenges: "Legacy printers needed a dedicated segment.",
        results: "Add measurable impact here, such as reduced broadcast traffic.",
        screenshots: [ {src: "image/wireframe.jpg", alt: "Wireframe network design"}]
      }
    },
  ],
  certifications: [
    { name: "Cybersecurity and Digital Security in the Internet of Things", issuer: "Cybersecurity Course", date: "Septermber 26, 2026", credentialId: "", url: "image/certifications.jpg", badge: "image/certifications.jpg" },
    { name: "CYBERSECURITYESSENTIAL: Protect Your Data Security Business", issuer: "CYBER SECURITY ESSENTIAL", date: "September 20, 2026", credentialId: "", url: "image/certifications1.jpg", badge: "image/certifications1.jpg" },
  ],
  experience: [
    {
      type: "Education", role: "BS in Information Technology", org: "Cavite State University - Bacoor Campus",
      start: "2024", end: "Present",
      summary: "",
      bullets: [],
      tech: [""]
    },
    {
      type: "Education", role: "BS in Information Technology", org: "ALABAT ISLAN NATIONAL HIGHSCHOOL y",
      start: "2022", end: "2024",
      summary: "",
      bullets: [], tech: []
    },
    {
      type: "Work", role: "ELECTRONIC PRODUCTS ASSEMBLY AND SERVICING ", org: "Local Workshop",
      start: "2023", end: "2024",
      summary: "Set up and maintained computers for a local nonprofit.",
      bullets: [], tech: []
    }
  ]
};
