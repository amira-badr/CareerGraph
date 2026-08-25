export const mockData = {
  // بيانات الأشخاص (Nodes: Person)
  users: [
    {
      id: "u1",
      name: "Amira Badr",
      title: "Full Stack Developer",
      email: "amira@example.com",
      city: "Minya",
      skills: ["JavaScript", "React", "Node.js", "Express", "MongoDB"],
      projects: ["SkillGraph Platform", "Layaleena Events", "LUNA Store"]
    }
  ],

  // بيانات الوظائف (Nodes: Job)
  jobs: [
    {
      id: "j1",
      title: "Full Stack Developer",
      company: "Wexa",
      location: "Cairo / Remote",
      skillsRequired: ["JavaScript", "React", "Node.js", "Express"],
      matchRate: "100%"
    },
    {
      id: "j2",
      title: "Frontend Developer",
      company: "Tech Corp",
      location: "Remote",
      skillsRequired: ["JavaScript", "React"],
      matchRate: "80%"
    },
    {
      id: "j3",
      title: "Backend Engineer",
      company: "DataNode Inc",
      location: "Alexandria",
      skillsRequired: ["Node.js", "Express", "MongoDB"],
      matchRate: "60%"
    }
  ],

  // بيانات المهارات (Nodes: Skill)
  skills: [
    { id: "s1", name: "JavaScript", category: "Language", countJobs: 15, countUsers: 24 },
    { id: "s2", name: "React", category: "Frontend", countJobs: 12, countUsers: 18 },
    { id: "s3", name: "Node.js", category: "Backend", countJobs: 8, countUsers: 10 },
    { id: "s4", name: "Express", category: "Backend", countJobs: 6, countUsers: 8 },
    { id: "s5", name: "MongoDB", category: "Database", countJobs: 5, countUsers: 12 }
  ],

  // هياكل العقد والعلاقات لتغذية مكتبة الرسم التفاعلي (Force Graph)
  graphData: {
    // العقد (Nodes) التي يمثل كل منها عنصرًا في الـ Graph
    nodes: [
      { id: "Amira", group: "Person", color: "#f59e0b" },
      { id: "JavaScript", group: "Skill", color: "#3b82f6" },
      { id: "React", group: "Skill", color: "#3b82f6" },
      { id: "Node.js", group: "Skill", color: "#3b82f6" },
      { id: "Full Stack Developer", group: "Job", color: "#10b981" },
      { id: "Frontend Developer", group: "Job", color: "#10b981" },
      { id: "Wexa", group: "Company", color: "#8b5cf6" }
    ],
    // الروابط والعلاقات بين العقد (Relationships)
    links: [
      { source: "Amira", target: "JavaScript", label: "HAS_SKILL" },
      { source: "Amira", target: "React", label: "HAS_SKILL" },
      { source: "Amira", target: "Node.js", label: "HAS_SKILL" },
      { source: "JavaScript", target: "Full Stack Developer", label: "REQUIRED_FOR" },
      { source: "React", target: "Full Stack Developer", label: "REQUIRED_FOR" },
      { source: "Node.js", target: "Full Stack Developer", label: "REQUIRED_FOR" },
      { source: "React", target: "Frontend Developer", label: "REQUIRED_FOR" },
      { source: "Full Stack Developer", target: "Wexa", label: "OFFERED_BY" }
    ]
  }
};
