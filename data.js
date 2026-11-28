// Seed Data for AfterClass Application
const INITIAL_DATA = {
  branches: [
    { id: "CSE", name: "Computer Science & Engineering", code: "CSE", icon: "fa-laptop-code", color: "indigo" },
    { id: "ECE", name: "Electronics & Communication Engineering", code: "ECE", icon: "fa-microchip", color: "sky" },
    { id: "IT", name: "Information Technology", code: "IT", icon: "fa-network-wired", color: "emerald" },
    { id: "ME", name: "Mechanical Engineering", code: "ME", icon: "fa-gears", color: "amber" },
    { id: "EE", name: "Electrical Engineering", code: "EE", icon: "fa-bolt", color: "yellow" },
    { id: "CE", name: "Civil Engineering", code: "CE", icon: "fa-building", color: "teal" }
  ],

  sections: {
    CSE: ["K2P26XC"],
    ECE: [],
    IT: [],
    ME: [],
    EE: [],
    CE: []
  },

  bookingTypes: [
    { id: "academic", label: "Academic / Subject Doubt", icon: "fa-book-open", desc: "1-on-1 concept clarification, syllabus topics, and theory queries" },
    { id: "project", label: "Project Mentorship & Review", icon: "fa-diagram-project", desc: "Minor/Major capstone project progress, tech stack guidance, and code review" },
    { id: "exam", label: "Exam & Assessment Discussion", icon: "fa-graduation-cap", desc: "Midterm paper analysis, assignment feedback, and preparation strategies" },
    { id: "research", label: "Research Paper / Thesis", icon: "fa-flask", desc: "Publishing guidance, IEEE paper review, and literature survey" },
    { id: "career", label: "Career & Higher Studies Guidance", icon: "fa-compass", desc: "Placement advice, recommendation letters (LOR), and MS/GATE tips" }
  ],

  doubtCategories: [
    { id: "conceptual", label: "Concept Understanding", badge: "bg-blue-100 text-blue-800 border-blue-200" },
    { id: "coding", label: "Coding / Lab Practical", badge: "bg-purple-100 text-purple-800 border-purple-200" },
    { id: "assignment", label: "Assignment / Homework", badge: "bg-amber-100 text-amber-800 border-amber-200" },
    { id: "project", label: "Project Guidance", badge: "bg-emerald-100 text-emerald-800 border-emerald-200" },
    { id: "exam", label: "Exam Preparation", badge: "bg-rose-100 text-rose-800 border-rose-200" }
  ],

  faculty: [
    {
      id: "fac_1",
      name: "Dr. Aarav Mehta",
      title: "Faculty — Design Thinking",
      branch: "CSE",
      sections: ["K2P26XC"],
      email: "aarav.mehta@university.edu",
      subjects: ["Design Thinking"],
      avatar: "https://ui-avatars.com/api/?name=Aarav+Mehta&background=4f46e5&color=fff&bold=true&size=256"
    },
    {
      id: "fac_2",
      name: "Prof. Rohan Verma",
      title: "Faculty — Orientation to Computing",
      branch: "CSE",
      sections: ["K2P26XC"],
      email: "rohan.verma@university.edu",
      subjects: ["Orientation to Computing"],
      avatar: "https://ui-avatars.com/api/?name=Rohan+Verma&background=0ea5e9&color=fff&bold=true&size=256"
    },
    {
      id: "fac_3",
      name: "Prof. Siddharth Nair",
      title: "Faculty — Internet Programming",
      branch: "CSE",
      sections: ["K2P26XC"],
      email: "siddharth.nair@university.edu",
      subjects: ["Internet Programming"],
      avatar: "https://ui-avatars.com/api/?name=Siddharth+Nair&background=8b5cf6&color=fff&bold=true&size=256"
    },
    {
      id: "fac_4",
      name: "Prof. Karan Malhotra",
      title: "Faculty — Python Programming",
      branch: "CSE",
      sections: ["K2P26XC"],
      email: "karan.malhotra@university.edu",
      subjects: ["Python Programming"],
      avatar: "https://ui-avatars.com/api/?name=Karan+Malhotra&background=10b981&color=fff&bold=true&size=256"
    },
    {
      id: "fac_5",
      name: "Dr. Neha Kapoor",
      title: "Faculty — Mathematics",
      branch: "CSE",
      sections: ["K2P26XC"],
      email: "neha.kapoor@university.edu",
      subjects: ["Mathematics"],
      avatar: "https://ui-avatars.com/api/?name=Neha+Kapoor&background=ec4899&color=fff&bold=true&size=256"
    },
    {
      id: "fac_6",
      name: "Dr. Vivek Kulkarni",
      title: "Faculty — Engineering Drawing",
      branch: "CSE",
      sections: ["K2P26XC"],
      email: "vivek.kulkarni@university.edu",
      subjects: ["Engineering Drawing"],
      avatar: "https://ui-avatars.com/api/?name=Vivek+Kulkarni&background=f59e0b&color=fff&bold=true&size=256"
    }
  ],

  currentUser: {
    role: "student",
    id: "stu_101",
    name: "Student",
    rollNo: "K2P26XC",
    branch: "CSE",
    section: "K2P26XC",
    email: "student@university.edu",
    avatar: "https://ui-avatars.com/api/?name=Student&background=4f46e5&color=fff&bold=true&size=256"
  },

  facultyUser: {
    role: "faculty",
    id: "fac_role",
    name: "Faculty",
    title: "Faculty Member",
    branch: "CSE",
    sections: ["K2P26XC"],
    email: "faculty@university.edu",
    avatar: "https://ui-avatars.com/api/?name=Faculty&background=0f172a&color=fff&bold=true&size=256"
  },

  doubts: [],

  appointments: []
};
