/**
 * Interactive Object-Frame Portfolio — Site & ROI Configuration
 * -------------------------------------------------------------------
 * Edit this file to update your bio, projects, awards,
 * certificates, education, and bounding-box coordinates.
 *
 * Coordinates are percentages relative to assets/scene.png (1084 x 1451).
 */
window.SITE_DATA = {
  profile: {
    name: "Your Name",
    domain: "yourname.blog",
    role: "Software Engineer & Builder",
    tagline: "Click any detected object in the frame to inspect.",
    links: [
      { label: "GitHub", url: "https://github.com/yourusername" },
      { label: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
      { label: "Email", url: "mailto:hello@example.com" }
    ]
  },

  boxes: [
    {
      id: "awards",
      label: "Awards",
      // confidence: "0.97",
      // Trophy on the left side of the shelf
      coords: { left: 23.5, top: 28.6, width: 11.4, height: 11.2 },
      eyebrow: "RECOGNITION // TROPHY_01",
      title: "Awards & Honors",
      summary: "Competitions, hackathons, and academic recognitions.",
      entries: [
        {
          title: "1st Place — Regional AI & Vision Hackathon",
          meta: "2025 · Your City",
          description: "Built a real-time computer vision accessibility tool in 36 hours with a team of three.",
          tags: ["OpenCV", "Python", "Edge AI"]
        },
        {
          title: "Dean's List for Academic Excellence",
          meta: "2024 · Computer Science",
          description: "Recognized among top 5% of the cohort across systems and algorithms coursework.",
          tags: ["Algorithms", "Systems"]
        },
        {
          title: "Finalist — National Olympiad in Informatics",
          meta: "2023",
          description: "Solved algorithmic optimization and graph-theory problems under timed competition.",
          tags: ["C++", "Competitive Programming"]
        }
      ]
    },
    {
      id: "certificates",
      label: "Certificates",
      // confidence: "0.96",
      // Framed certificate in the middle of the shelf
      coords: { left: 41.0, top: 32.6, width: 14.3, height: 7.4 },
      eyebrow: "CREDENTIALS // CERT_02",
      title: "Certificates",
      summary: "Verified technical certifications and specialized coursework.",
      entries: [
        {
          title: "Deep Learning Specialization",
          meta: "DeepLearning.AI · 2025",
          description: "Neural networks, CNNs, sequence models, and hyperparameter tuning.",
          tags: ["PyTorch", "CNNs"],
          link: { label: "Verify Credential", url: "#" }
        },
        {
          title: "AWS Certified Cloud Practitioner",
          meta: "Amazon Web Services · 2024",
          description: "Cloud architecture fundamentals, deployment, security, and cost optimization.",
          tags: ["AWS", "Cloud"],
          link: { label: "Verify Credential", url: "#" }
        },
        {
          title: "CS50x: Introduction to Computer Science",
          meta: "HarvardX · 2023",
          description: "Foundations of C, Python, SQL, and web engineering.",
          tags: ["C", "Python", "SQL"]
        }
      ]
    },
    {
      id: "education",
      label: "Education",
      // confidence: "0.95",
      // Books on the right side of the shelf
      coords: { left: 57.2, top: 30.7, width: 9.2, height: 9.2 },
      eyebrow: "ACADEMICS // EDU_03",
      title: "Education",
      summary: "Formal studies, focus areas, and continuous reading.",
      entries: [
        {
          title: "B.Sc. in Computer Science",
          meta: "2022 – 2026 (Expected)",
          description: "Focusing on Computer Vision, Distributed Systems, and Human-Computer Interaction.",
          tags: ["Computer Vision", "Distributed Systems", "HCI"]
        },
        {
          title: "Selected Coursework",
          meta: "Core & Electives",
          description: "Data Structures & Algorithms, Machine Learning, Operating Systems, Linear Algebra, Databases.",
          tags: ["ML", "OS", "Linear Algebra"]
        }
      ]
    },
    {
      id: "about",
      label: "About me",
      // confidence: "0.99",
      // Subject's face / portrait
      coords: { left: 47.6, top: 43.2, width: 10.6, height: 9.4 },
      eyebrow: "SUBJECT // PERSON_00",
      title: "About Me",
      summary: "Software engineer curious about computer vision, clean interfaces, and practical AI.",
      entries: [
        {
          title: "Who I Am",
          meta: "Your City · Available for interesting problems",
          description: "I like building fast, thoughtful software that feels simple on the surface. Most of my time goes into full-stack web apps, computer vision experiments, and writing about what I learn.",
          tags: ["TypeScript", "Python", "OpenCV", "UI Engineering"]
        },
        {
          title: "Currently Exploring",
          meta: "2026",
          description: "Real-time browser vision pipelines, local-first web apps, and minimal interactive storytelling.",
          tags: ["WebGPU", "Local-First", "Design Systems"]
        }
      ],
      showProfileLinks: true
    },
    {
      id: "projects",
      label: "Projects",
      // confidence: "0.98",
      // MacBook on the desk
      coords: { left: 44.5, top: 53.9, width: 15.6, height: 7.9 },
      eyebrow: "WORK // LAPTOP_04",
      title: "Projects",
      summary: "Selected things I've designed, trained, and shipped.",
      entries: [
        {
          title: "VisionFrame — Interactive Image Annotator",
          meta: "2026 · Open Source",
          description: "Lightweight browser tool for drawing OpenCV-style bounding boxes and exporting JSON datasets.",
          tags: ["Canvas", "Vanilla JS", "OpenCV"],
          link: { label: "GitHub Repo", url: "#" }
        },
        {
          title: "NoteFlow — Local-First Markdown Studio",
          meta: "2025",
          description: "Zero-latency writing environment with instant full-text search and keyboard-first navigation.",
          tags: ["IndexedDB", "TypeScript", "PWA"],
          link: { label: "Live Demo", url: "#" }
        },
        {
          title: "PulseAPI — Minimal Uptime Monitor",
          meta: "2024",
          description: "Self-hosted status page and webhook alerter running on a single $4 VPS.",
          tags: ["Go", "SQLite", "Docker"],
          link: { label: "Case Study", url: "#" }
        }
      ]
    }
  ]
};
