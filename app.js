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

/**
 * AfterClass — Student & Faculty Portal Logic
 * Student Flow: Type -> Branch -> Section -> Faculty
 * Faculty Flow: Appointment Approval & Time Scheduling + Doubt Solving
 */

class AfterClassApp {
  constructor() {
    this.storageKey = "afterclass_app_state_v6";
    this.loadState();

    this.selectedDoubtType = "conceptual";
    this.selectedBookingType = "academic";
    this.studentDoubtFilter = "all";
    this.studentAptFilter = "all";
    this.facAptFilter = "all";
    this.facDoubtFilter = "all";
    this.currentViewingDoubtId = null;

    this.init();
  }

  loadState() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.data = { ...INITIAL_DATA, ...parsed };
      } catch (e) {
        this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
      }
    } else {
      this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
      this.saveState();
    }
    this.data.notifications = this.data.notifications || [];
  }

  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.data));
  }

  init() {
    this.renderDoubtTypes();
    this.renderBookingTypes();
    this.populateBranches();
    this.setupDefaultDate();
    this.applyRoleUI();
  }

  // ==========================================
  // ROLE SWITCHER DROPDOWN (Student <-> Faculty)
  // ==========================================
  onRoleChange(role) {
    if (role === "faculty") {
      this.data.currentUser = JSON.parse(JSON.stringify(this.data.facultyUser));
      this.showToast("Switched to Faculty Portal", "info");
    } else {
      this.data.currentUser = JSON.parse(JSON.stringify(INITIAL_DATA.currentUser));
      this.showToast("Switched to Student Portal", "info");
    }
    this.saveState();
    this.applyRoleUI();
    if (this.currentViewingDoubtId) {
      this.openDoubtDetailModal(this.currentViewingDoubtId);
    }
  }

  applyRoleUI() {
    const isFaculty = this.data.currentUser.role === "faculty";

    const roleSelect = document.getElementById("role-select");
    if (roleSelect) roleSelect.value = isFaculty ? "faculty" : "student";

    const avatarEl = document.getElementById("header-user-avatar");
    if (avatarEl) avatarEl.src = this.data.currentUser.avatar;

    const portalLabel = document.getElementById("header-portal-label");
    if (portalLabel) {
      portalLabel.textContent = isFaculty ? "Faculty Portal" : "Student Portal";
      portalLabel.className = isFaculty
        ? "hidden sm:inline-block ml-1.5 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-slate-900 text-white rounded"
        : "hidden sm:inline-block ml-1.5 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-brand-50 text-brand-700 rounded";
    }

    // Toggle workspaces & navbars
    document.getElementById("student-nav").classList.toggle("hidden", isFaculty);
    document.getElementById("student-workspace").classList.toggle("hidden", isFaculty);
    document.getElementById("faculty-nav").classList.toggle("hidden", !isFaculty);
    document.getElementById("faculty-workspace").classList.toggle("hidden", !isFaculty);

    this.updateBadges();
    if (isFaculty) {
      this.renderFacultyDashboard();
    } else {
      this.renderStudentNotices();
      this.renderStudentDoubts();
      this.renderStudentActivity();
    }
  }

  renderStudentNotices() {
    const container = document.getElementById("student-notices-container");
    if (!container) return;

    const notices = (this.data.notifications || []).filter(n => !n.read);
    if (notices.length === 0) {
      container.classList.add("hidden");
      container.innerHTML = "";
      return;
    }

    container.classList.remove("hidden");
    container.innerHTML = notices.map(n => `
      <div class="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start justify-between gap-3 shadow-sm">
        <div class="flex items-start space-x-3">
          <div class="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
            <i class="fa-solid fa-bell"></i>
          </div>
          <div>
            <p class="text-xs font-bold text-rose-900">Appointment Notice</p>
            <p class="text-xs text-rose-800 mt-0.5">${n.message}</p>
            <button type="button" onclick="app.switchStudentTab('activity')" class="text-[11px] font-bold text-rose-700 underline mt-1">View My Activity</button>
          </div>
        </div>
        <button type="button" onclick="app.dismissNotice('${n.id}')" class="text-xs font-semibold text-rose-600 hover:text-rose-900 px-2 py-1 rounded-lg hover:bg-rose-100 transition">
          Dismiss
        </button>
      </div>
    `).join("");
  }

  dismissNotice(id) {
    const notice = (this.data.notifications || []).find(n => n.id === id);
    if (notice) notice.read = true;
    this.saveState();
    this.renderStudentNotices();
  }

  // ==========================================
  // TAB NAVIGATION
  // ==========================================
  switchStudentTab(tabId) {
    ["doubt", "booking", "activity"].forEach(t => {
      const section = document.getElementById(`tab-${t}`);
      const btn = document.getElementById(`nav-${t}`);
      if (section) section.classList.toggle("hidden", t !== tabId);
      if (btn) {
        btn.className = t === tabId
          ? "px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-white text-brand-600 shadow-sm"
          : "px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition text-slate-600 hover:text-brand-600";
      }
    });
    if (tabId === "activity") this.renderStudentActivity();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  switchFacultyTab(tabId) {
    ["appointments", "doubts"].forEach(t => {
      const section = document.getElementById(`tab-fac-${t}`);
      const btn = document.getElementById(`nav-fac-${t}`);
      if (section) section.classList.toggle("hidden", t !== tabId);
      if (btn) {
        btn.className = t === tabId
          ? "px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition bg-white text-brand-600 shadow-sm"
          : "px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition text-slate-600 hover:text-brand-600";
      }
    });
    this.renderFacultyDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================
  // SHARED HELPERS (Branch / Section / Faculty)
  // ==========================================
  populateBranches() {
    const branchOptions = `<option value="">Select Branch...</option>` +
      this.data.branches.map(b => `<option value="${b.id}">${b.name} (${b.code})</option>`).join("");

    const dBranch = document.getElementById("doubt-branch");
    const bBranch = document.getElementById("booking-branch");
    if (dBranch) dBranch.innerHTML = branchOptions;
    if (bBranch) bBranch.innerHTML = branchOptions;

    this.updateSectionDatalist("");
  }

  updateSectionDatalist(branchId) {
    const datalist = document.getElementById("section-suggestions");
    if (!datalist) return;
    const secs = branchId && this.data.sections[branchId]
      ? this.data.sections[branchId]
      : Object.values(this.data.sections).flat();
    datalist.innerHTML = secs.map(s => `<option value="${s}">`).join("");
  }

  matchesSection(sectionsList, entered) {
    if (!entered || !entered.trim()) return false;
    const q = entered.trim().toUpperCase();
    return (sectionsList || []).some(s => {
      const t = s.toUpperCase();
      return t === q || t.endsWith("-" + q) || t.includes(q);
    });
  }

  getMatchingFaculty(branchId, sectionVal) {
    if (!branchId || !sectionVal || !sectionVal.trim()) return [];
    return this.data.faculty.filter(f => f.branch === branchId && this.matchesSection(f.sections, sectionVal));
  }

  // ==========================================
  // STUDENT: ASK A DOUBT
  // ==========================================
  renderDoubtTypes() {
    const grid = document.getElementById("doubt-type-grid");
    if (!grid) return;

    grid.innerHTML = this.data.doubtCategories.map(cat => {
      const active = this.selectedDoubtType === cat.id;
      return `
        <button type="button" onclick="app.selectDoubtType('${cat.id}')" class="p-2.5 rounded-xl border text-left transition ${active ? 'border-brand-600 bg-brand-50 text-brand-700 ring-1 ring-brand-600' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'}">
          <span class="block text-xs font-bold leading-snug">${cat.label}</span>
        </button>
      `;
    }).join("");
  }

  selectDoubtType(typeId) {
    this.selectedDoubtType = typeId;
    this.renderDoubtTypes();
  }

  onDoubtBranchChange(branchId) {
    this.updateSectionDatalist(branchId);
    const secInput = document.getElementById("doubt-section");
    this.updateDoubtFacultySelect(branchId, secInput ? secInput.value : "");
  }

  onDoubtSectionChange(sectionVal) {
    const branchEl = document.getElementById("doubt-branch");
    this.updateDoubtFacultySelect(branchEl ? branchEl.value : "", sectionVal);
  }

  updateDoubtFacultySelect(branchId, sectionVal) {
    const select = document.getElementById("doubt-faculty");
    if (!select) return;

    if (!branchId) {
      select.disabled = true;
      select.innerHTML = `<option value="">Select branch first...</option>`;
      return;
    }
    if (!sectionVal || !sectionVal.trim()) {
      select.disabled = true;
      select.innerHTML = `<option value="">Enter section first...</option>`;
      return;
    }

    const matched = this.getMatchingFaculty(branchId, sectionVal);
    select.disabled = false;

    if (matched.length === 0) {
      select.innerHTML = `<option value="">No faculty found for ${sectionVal}</option>`;
      return;
    }

    select.innerHTML = `<option value="">Select Faculty...</option>` +
      matched.map(f => `<option value="${f.id}">${f.name} (${f.subjects.join(", ")})</option>`).join("");
  }

  onDoubtFacultyChange(facultyId) {
    const subjectInput = document.getElementById("doubt-subject");
    if (!subjectInput || !facultyId) return;
    const fac = this.data.faculty.find(f => f.id === facultyId);
    if (fac && fac.subjects.length > 0) {
      subjectInput.value = fac.subjects[0];
    }
  }

  submitDoubt(event) {
    event.preventDefault();

    const branch = document.getElementById("doubt-branch").value;
    const section = document.getElementById("doubt-section").value.trim();
    const facultyId = document.getElementById("doubt-faculty").value;
    const subject = document.getElementById("doubt-subject").value.trim();
    const title = document.getElementById("doubt-title").value.trim();
    const description = document.getElementById("doubt-desc").value.trim();
    const codeSnippet = document.getElementById("doubt-code").value.trim();
    const isUrgent = document.getElementById("doubt-urgent").checked;

    const teacher = this.data.faculty.find(f => f.id === facultyId);
    if (!branch || !section || !teacher) {
      this.showToast("Please select doubt type, branch, section, and faculty.", "error");
      return;
    }

    const user = this.data.currentUser;
    this.data.doubts.unshift({
      id: "dbt_" + Date.now(),
      title,
      branch,
      section,
      teacherId: teacher.id,
      teacherName: teacher.name,
      studentName: user.name,
      subject,
      category: this.selectedDoubtType,
      priority: isUrgent ? "urgent" : "normal",
      createdAt: "Just now",
      timestamp: Date.now(),
      description,
      codeSnippet,
      status: "open",
      upvotes: 1,
      userUpvoted: true,
      answers: []
    });

    this.saveState();
    document.getElementById("doubt-form").reset();
    this.updateDoubtFacultySelect("", "");
    this.renderStudentDoubts();
    this.updateBadges();
    this.showToast(`Doubt sent to ${teacher.name}!`, "success");
  }

  setDoubtFilter(filter) {
    this.studentDoubtFilter = filter;
    ["all", "open", "resolved", "cancelled"].forEach(f => {
      const btn = document.getElementById(`df-${f}`);
      if (!btn) return;
      btn.className = f === filter
        ? "px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-sm"
        : "px-2.5 py-1 rounded-md font-semibold text-slate-600";
    });
    this.renderStudentDoubts();
  }

  renderStudentDoubts() {
    const container = document.getElementById("doubts-feed-container");
    const countEl = document.getElementById("doubts-count-label");
    const searchEl = document.getElementById("doubts-search");
    if (!container) return;

    const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
    const doubts = this.data.doubts.filter(d => {
      if (this.studentDoubtFilter !== "all" && d.status !== this.studentDoubtFilter) return false;
      if (query) {
        const hay = `${d.title} ${d.description} ${d.subject} ${d.teacherName} ${d.section}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (countEl) countEl.textContent = `${doubts.length}`;

    if (doubts.length === 0) {
      container.innerHTML = `
        <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
          ${this.data.doubts.length === 0 ? "No doubts posted yet. Use the form above to ask your faculty!" : "No doubts match your filter."}
        </div>
      `;
      return;
    }

    container.innerHTML = doubts.map(d => {
      const cat = this.data.doubtCategories.find(c => c.id === d.category) || { label: d.category, badge: "bg-slate-100 text-slate-700" };
      const isResolved = d.status === "resolved";
      const isCancelled = d.status === "cancelled";
      const statusBadge = isCancelled
        ? `<span class="text-slate-600 font-semibold bg-slate-100 px-2 py-0.5 rounded-full text-[11px]">Cancelled</span>`
        : isResolved
          ? `<span class="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full text-[11px]"><i class="fa-solid fa-circle-check mr-1"></i>Solved</span>`
          : `<span class="text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-full text-[11px]">Pending</span>`;

      return `
        <div class="bg-white rounded-2xl border ${isCancelled ? 'border-slate-200 opacity-75' : 'border-slate-200 hover:border-brand-300'} p-4 flex gap-3.5 transition shadow-sm">
          <div class="flex flex-col items-center bg-slate-50 border border-slate-100 rounded-xl px-2.5 py-2 self-start">
            <button onclick="app.toggleUpvote('${d.id}', event)" class="text-slate-500 hover:text-brand-600 ${d.userUpvoted ? 'text-brand-600' : ''}">
              <i class="fa-solid fa-arrow-up text-xs"></i>
            </button>
            <span class="text-xs font-bold text-slate-800">${d.upvotes}</span>
          </div>

          <div class="flex-1 cursor-pointer space-y-1.5" onclick="app.openDoubtDetailModal('${d.id}')">
            <div class="flex flex-wrap items-center gap-2 text-[11px]">
              <span class="px-2 py-0.5 rounded-full font-bold border ${cat.badge}">${cat.label}</span>
              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">${d.branch} • ${d.section}</span>
              <span class="text-slate-500 font-medium">${d.subject}</span>
              ${d.priority === 'urgent' ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">Urgent</span>` : ''}
              <span class="ml-auto text-slate-400">${d.createdAt}</span>
            </div>

            <h3 class="text-sm sm:text-base font-bold text-slate-900 hover:text-brand-600">${d.title}</h3>
            <p class="text-xs text-slate-600 line-clamp-2">${d.description}</p>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-100 text-xs">
              <span class="text-slate-500">To: <strong class="text-brand-700">${d.teacherName}</strong></span>
              <div class="flex items-center space-x-2.5">
                ${statusBadge}
                <span class="text-slate-500"><i class="fa-regular fa-comment-dots mr-1"></i>${d.answers.length}</span>
                ${d.status === 'open' ? `<button type="button" onclick="app.cancelDoubt('${d.id}', event)" class="text-amber-700 hover:bg-amber-50 font-semibold px-2 py-0.5 rounded-md transition">Cancel</button>` : ''}
                <button type="button" onclick="app.deleteDoubt('${d.id}', event)" class="text-rose-600 hover:bg-rose-50 font-semibold px-2 py-0.5 rounded-md transition">Delete</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  cancelDoubt(doubtId, event) {
    if (event) event.stopPropagation();
    const doubt = this.data.doubts.find(d => d.id === doubtId);
    if (!doubt) return;
    doubt.status = "cancelled";
    this.saveState();
    this.updateBadges();
    this.renderStudentDoubts();
    this.renderStudentActivity();
    this.showToast("Doubt cancelled.", "info");
  }

  deleteDoubt(doubtId, event) {
    if (event) event.stopPropagation();
    this.data.doubts = this.data.doubts.filter(d => d.id !== doubtId);
    if (this.currentViewingDoubtId === doubtId) {
      this.closeDoubtDetailModal();
    }
    this.saveState();
    this.updateBadges();
    this.renderStudentDoubts();
    this.renderStudentActivity();
    this.showToast("Doubt deleted.", "info");
  }

  toggleUpvote(doubtId, event) {
    event.stopPropagation();
    const doubt = this.data.doubts.find(d => d.id === doubtId);
    if (!doubt) return;
    doubt.userUpvoted = !doubt.userUpvoted;
    doubt.upvotes += doubt.userUpvoted ? 1 : -1;
    this.saveState();
    this.renderStudentDoubts();
  }

  // ==========================================
  // STUDENT: BOOK APPOINTMENT
  // ==========================================
  renderBookingTypes() {
    const grid = document.getElementById("booking-type-grid");
    if (!grid) return;

    grid.innerHTML = this.data.bookingTypes.map(type => {
      const active = this.selectedBookingType === type.id;
      return `
        <button type="button" onclick="app.selectBookingType('${type.id}')" class="p-3 rounded-xl border text-left transition flex items-start space-x-2.5 ${active ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600' : 'border-slate-200 bg-slate-50 hover:border-brand-300'}">
          <div class="w-8 h-8 rounded-lg ${active ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200'} flex items-center justify-center shrink-0">
            <i class="fa-solid ${type.icon} text-xs"></i>
          </div>
          <div>
            <span class="block text-xs font-bold text-slate-900">${type.label}</span>
            <span class="block text-[11px] text-slate-500 leading-tight mt-0.5">${type.desc}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  selectBookingType(typeId) {
    this.selectedBookingType = typeId;
    this.renderBookingTypes();
  }

  onBookingBranchChange(branchId) {
    this.updateSectionDatalist(branchId);
    const secInput = document.getElementById("booking-section");
    this.updateBookingFacultySelect(branchId, secInput ? secInput.value : "");
  }

  onBookingSectionChange(sectionVal) {
    const branchEl = document.getElementById("booking-branch");
    this.updateBookingFacultySelect(branchEl ? branchEl.value : "", sectionVal);
  }

  updateBookingFacultySelect(branchId, sectionVal) {
    const select = document.getElementById("booking-faculty");
    const preview = document.getElementById("booking-faculty-preview");

    if (preview) preview.classList.add("hidden");
    if (!select) return;

    if (!branchId) {
      select.disabled = true;
      select.innerHTML = `<option value="">Select branch first...</option>`;
      return;
    }
    if (!sectionVal || !sectionVal.trim()) {
      select.disabled = true;
      select.innerHTML = `<option value="">Enter section first...</option>`;
      return;
    }

    const matched = this.getMatchingFaculty(branchId, sectionVal);
    select.disabled = false;

    if (matched.length === 0) {
      select.innerHTML = `<option value="">No faculty found for ${sectionVal}</option>`;
      return;
    }

    select.innerHTML = `<option value="">Select Faculty...</option>` +
      matched.map(f => `<option value="${f.id}">${f.name} (${f.subjects.join(", ")})</option>`).join("");
  }

  onBookingFacultyChange(facultyId) {
    const preview = document.getElementById("booking-faculty-preview");
    const subjectInput = document.getElementById("booking-subject");

    const fac = this.data.faculty.find(f => f.id === facultyId);
    if (!fac) {
      if (preview) preview.classList.add("hidden");
      return;
    }

    if (subjectInput && !subjectInput.value.trim() && fac.subjects.length > 0) {
      subjectInput.value = fac.subjects[0];
    }

    if (preview) {
      preview.classList.remove("hidden");
      preview.innerHTML = `
        <div class="flex items-center space-x-3">
          <img src="${fac.avatar}" class="w-11 h-11 rounded-xl object-cover">
          <div>
            <p class="text-sm font-bold text-slate-900">${fac.name}</p>
            <p class="text-xs text-slate-500">${fac.title} • ${fac.branch}</p>
          </div>
        </div>
        <div class="text-xs text-slate-500">
          <i class="fa-regular fa-clock text-brand-600 mr-1"></i> Time will be scheduled by faculty
        </div>
      `;
    }
  }

  setupDefaultDate() {
    const dateEl = document.getElementById("booking-date");
    if (!dateEl) return;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const str = tomorrow.toISOString().split("T")[0];
    dateEl.value = str;
    dateEl.min = new Date().toISOString().split("T")[0];
  }

  submitAppointment(event) {
    event.preventDefault();

    const branch = document.getElementById("booking-branch").value;
    const section = document.getElementById("booking-section").value.trim();
    const facultyId = document.getElementById("booking-faculty").value;
    const date = document.getElementById("booking-date").value;
    const subject = document.getElementById("booking-subject").value.trim();
    const agenda = document.getElementById("booking-agenda").value.trim();
    const modeEl = document.querySelector('input[name="booking-mode"]:checked');
    const mode = modeEl ? modeEl.value : "in-person";

    const teacher = this.data.faculty.find(f => f.id === facultyId);
    if (!branch || !section || !teacher) {
      this.showToast("Please select appointment type, branch, section, and faculty.", "error");
      return;
    }

    const purposeObj = this.data.bookingTypes.find(t => t.id === this.selectedBookingType) || { label: "Academic" };
    const user = this.data.currentUser;

    this.data.appointments.unshift({
      id: "apt_" + Date.now(),
      teacherId: teacher.id,
      teacherName: teacher.name,
      studentName: user.name,
      branch,
      section,
      type: this.selectedBookingType,
      typeLabel: purposeObj.label,
      subject,
      agenda,
      date,
      timeSlot: "",
      mode,
      location: mode === "in-person" ? "In-Person (On Campus)" : "Google Meet",
      meetLink: mode === "virtual" ? `https://meet.google.com/ac-${Math.random().toString(36).substring(2, 6)}-meet` : "",
      status: "pending",
      createdAt: "Just now"
    });

    this.saveState();
    document.getElementById("booking-form").reset();
    this.setupDefaultDate();
    this.updateBookingFacultySelect("", "");
    this.updateBadges();
    this.switchStudentTab("activity");
    this.showToast(`Appointment requested with ${teacher.name} for ${date}.`, "success");
  }

  // ==========================================
  // STUDENT: MY ACTIVITY
  // ==========================================
  setAptFilter(filter) {
    this.studentAptFilter = filter;
    ["all", "pending", "confirmed", "cancelled"].forEach(f => {
      const btn = document.getElementById(`af-${f}`);
      if (!btn) return;
      btn.className = f === filter
        ? "px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-sm"
        : "px-2.5 py-1 rounded-md font-semibold text-slate-600";
    });
    this.renderStudentActivity();
  }

  renderStudentActivity() {
    const aptList = document.getElementById("student-appointments-list");
    const dbtList = document.getElementById("student-activity-doubts");

    if (aptList) {
      const list = this.data.appointments.filter(a => this.studentAptFilter === "all" || a.status === this.studentAptFilter);
      if (list.length === 0) {
        aptList.innerHTML = `<div class="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">No appointments in this view.</div>`;
      } else {
        aptList.innerHTML = list.map(apt => {
          const isConfirmed = apt.status === "confirmed";
          const isCancelled = apt.status === "cancelled";
          const badgeClass = isCancelled
            ? "bg-rose-100 text-rose-800"
            : isConfirmed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800";
          const badgeText = isCancelled
            ? "Cancelled by Faculty"
            : isConfirmed ? "Confirmed" : "Pending Faculty Time";

          return `
          <div class="bg-white rounded-2xl border ${isCancelled ? 'border-rose-200 bg-rose-50/20' : 'border-slate-200'} p-4 space-y-2.5 shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-50 text-brand-700">${apt.typeLabel}</span>
                <h3 class="text-sm sm:text-base font-bold text-slate-900 mt-1">${apt.subject}</h3>
              </div>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full ${badgeClass}">
                ${badgeText}
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl text-xs text-slate-700">
              <div><span class="text-slate-400">Faculty:</span> <strong>${apt.teacherName}</strong></div>
              <div><span class="text-slate-400">Class:</span> <strong>${apt.branch} • ${apt.section}</strong></div>
              <div><span class="text-slate-400">Schedule:</span> <strong>${apt.date}${apt.timeSlot ? ` at ${apt.timeSlot}` : isCancelled ? " (Cancelled)" : " (Time pending)"}</strong></div>
            </div>

            <p class="text-xs text-slate-600"><strong>Agenda:</strong> ${apt.agenda}</p>

            ${isCancelled ? `
              <div class="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-2.5 rounded-xl flex items-center space-x-2">
                <i class="fa-solid fa-circle-exclamation text-rose-600"></i>
                <span><strong>Notice:</strong> This appointment was cancelled by faculty.</span>
              </div>
            ` : ''}

            <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <span class="text-slate-500"><i class="fa-solid ${apt.mode === 'virtual' ? 'fa-video text-sky-600' : 'fa-door-open text-brand-600'} mr-1"></i> ${apt.location}</span>
              <div class="flex items-center space-x-2">
                ${apt.mode === 'virtual' && isConfirmed ? `<a href="${apt.meetLink}" target="_blank" class="bg-sky-600 text-white font-bold px-3 py-1 rounded-lg">Join Meet</a>` : ''}
                <button onclick="app.cancelAppointment('${apt.id}')" class="text-rose-600 hover:bg-rose-50 font-semibold px-3 py-1 rounded-lg">${isCancelled ? 'Remove' : 'Cancel'}</button>
              </div>
            </div>
          </div>
        `;
        }).join("");
      }
    }

    if (dbtList) {
      if (this.data.doubts.length === 0) {
        dbtList.innerHTML = `<div class="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">No doubts posted yet.</div>`;
      } else {
        dbtList.innerHTML = this.data.doubts.map(d => {
          const isResolved = d.status === "resolved";
          const isCancelled = d.status === "cancelled";
          const badge = isCancelled
            ? `<span class="text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 bg-slate-100 text-slate-600">Cancelled</span>`
            : `<span class="text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${isResolved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${isResolved ? 'Solved' : 'Open'} (${d.answers.length})</span>`;

          return `
          <div onclick="app.openDoubtDetailModal('${d.id}')" class="bg-white rounded-2xl border border-slate-200 hover:border-brand-300 p-4 cursor-pointer transition flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="text-[11px] text-slate-500">${d.branch} • ${d.section} • To ${d.teacherName}</p>
              <h4 class="text-sm font-bold text-slate-900">${d.title}</h4>
            </div>
            <div class="flex items-center space-x-2">
              ${badge}
              ${d.status === 'open' ? `<button type="button" onclick="app.cancelDoubt('${d.id}', event)" class="text-xs text-amber-700 hover:bg-amber-50 font-semibold px-2.5 py-1 rounded-lg">Cancel</button>` : ''}
              <button type="button" onclick="app.deleteDoubt('${d.id}', event)" class="text-xs text-rose-600 hover:bg-rose-50 font-semibold px-2.5 py-1 rounded-lg">Delete</button>
            </div>
          </div>
        `;
        }).join("");
      }
    }
  }

  // ==========================================
  // FACULTY INTERFACE (Appointments + Doubt Solving)
  // ==========================================
  setFacAptFilter(filter) {
    this.facAptFilter = filter;
    ["all", "pending", "confirmed"].forEach(f => {
      const btn = document.getElementById(`faf-${f}`);
      if (!btn) return;
      btn.className = f === filter
        ? "px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-sm"
        : "px-2.5 py-1 rounded-md font-semibold text-slate-600";
    });
    this.renderFacultyAppointments();
  }

  setFacDoubtFilter(filter) {
    this.facDoubtFilter = filter;
    ["all", "open", "resolved"].forEach(f => {
      const btn = document.getElementById(`fdf-${f}`);
      if (!btn) return;
      btn.className = f === filter
        ? "px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-sm"
        : "px-2.5 py-1 rounded-md font-semibold text-slate-600";
    });
    this.renderFacultyDoubts();
  }

  renderFacultyDashboard() {
    const pendingApts = this.data.appointments.filter(a => a.status === "pending").length;
    const confirmedApts = this.data.appointments.filter(a => a.status === "confirmed").length;
    const openDoubts = this.data.doubts.filter(d => d.status === "open").length;
    const solvedDoubts = this.data.doubts.filter(d => d.status === "resolved").length;

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt("fac-stat-pending", pendingApts);
    setTxt("fac-stat-confirmed", confirmedApts);
    setTxt("fac-stat-open-doubts", openDoubts);
    setTxt("fac-stat-solved-doubts", solvedDoubts);

    this.renderFacultyAppointments();
    this.renderFacultyDoubts();
  }

  renderFacultyAppointments() {
    const container = document.getElementById("faculty-appointments-list");
    if (!container) return;

    const list = this.data.appointments.filter(a => this.facAptFilter === "all" || a.status === this.facAptFilter);

    if (list.length === 0) {
      container.innerHTML = `
        <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
          ${this.data.appointments.length === 0 ? "No student appointment requests yet." : "No appointments match this filter."}
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(apt => {
      const isConfirmed = apt.status === "confirmed";
      const isCancelled = apt.status === "cancelled";
      const badgeClass = isCancelled
        ? "bg-rose-100 text-rose-800"
        : isConfirmed ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800";
      const badgeText = isCancelled
        ? "Cancelled"
        : isConfirmed ? "Approved & Scheduled" : "Needs Time & Approval";

      return `
      <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-50 text-brand-700">${apt.typeLabel}</span>
            <h3 class="text-sm sm:text-base font-bold text-slate-900 mt-1">${apt.subject}</h3>
          </div>
          <span class="text-xs font-bold px-2.5 py-1 rounded-full ${badgeClass}">
            ${badgeText}
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl text-xs text-slate-700">
          <div><span class="text-slate-400">Requested For:</span> <strong>${apt.teacherName}</strong></div>
          <div><span class="text-slate-400">Student Class:</span> <strong>${apt.branch} • ${apt.section}</strong></div>
          <div><span class="text-slate-400">Date & Time:</span> <strong>${apt.date}${apt.timeSlot ? ` at ${apt.timeSlot}` : isCancelled ? " (Cancelled)" : " (Not scheduled)"}</strong></div>
        </div>

        <p class="text-xs text-slate-600"><strong>Agenda:</strong> ${apt.agenda}</p>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
          <span class="text-slate-500"><i class="fa-solid ${apt.mode === 'virtual' ? 'fa-video text-sky-600' : 'fa-door-open text-brand-600'} mr-1"></i> ${apt.location}</span>
          <div class="flex flex-wrap items-center gap-2">
            ${apt.status === 'pending' ? `
              <label class="text-[11px] font-semibold text-slate-500">Set Time:</label>
              <input type="time" id="schedule-time-${apt.id}" value="15:00" class="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-semibold text-slate-800">
              <button onclick="app.approveAppointment('${apt.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-1.5 rounded-lg transition shadow-sm">
                <i class="fa-solid fa-check mr-1"></i> Schedule & Approve
              </button>
            ` : ''}
            ${apt.mode === 'virtual' && isConfirmed ? `<a href="${apt.meetLink}" target="_blank" class="bg-sky-600 text-white font-bold px-3 py-1.5 rounded-lg">Join Meet</a>` : ''}
            ${!isCancelled ? `<button onclick="app.cancelAppointment('${apt.id}')" class="text-rose-600 hover:bg-rose-50 font-semibold px-3 py-1.5 rounded-lg">Decline / Cancel</button>` : ''}
          </div>
        </div>
      </div>
    `;
    }).join("");
  }

  renderFacultyDoubts() {
    const container = document.getElementById("faculty-doubts-list");
    const searchEl = document.getElementById("fac-doubts-search");
    if (!container) return;

    const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
    const doubts = this.data.doubts.filter(d => {
      if (d.status === "cancelled") return false;
      if (this.facDoubtFilter !== "all" && d.status !== this.facDoubtFilter) return false;
      if (query) {
        const hay = `${d.title} ${d.description} ${d.subject} ${d.teacherName} ${d.section}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (doubts.length === 0) {
      container.innerHTML = `
        <div class="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
          ${this.data.doubts.length === 0 ? "No student doubts submitted yet." : "No doubts match this filter."}
        </div>
      `;
      return;
    }

    container.innerHTML = doubts.map(d => {
      const cat = this.data.doubtCategories.find(c => c.id === d.category) || { label: d.category, badge: "bg-slate-100 text-slate-700" };
      const isResolved = d.status === "resolved";
      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5 shadow-sm">
          <div class="flex flex-wrap items-center gap-2 text-[11px]">
            <span class="px-2 py-0.5 rounded-full font-bold border ${cat.badge}">${cat.label}</span>
            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">${d.branch} • ${d.section}</span>
            <span class="text-slate-500 font-medium">${d.subject}</span>
            ${d.priority === 'urgent' ? `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">Urgent</span>` : ''}
            <span class="ml-auto text-slate-400">${d.createdAt}</span>
          </div>

          <h3 class="text-sm sm:text-base font-bold text-slate-900">${d.title}</h3>
          <p class="text-xs text-slate-600 line-clamp-2">${d.description}</p>

          <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
            <span class="text-slate-500">Assigned to: <strong class="text-slate-800">${d.teacherName}</strong></span>
            <button onclick="app.openDoubtDetailModal('${d.id}')" class="${isResolved ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-brand-600 text-white hover:bg-brand-700'} font-bold px-3.5 py-1.5 rounded-lg transition">
              <i class="fa-solid ${isResolved ? 'fa-eye' : 'fa-pen-to-square'} mr-1"></i>
              ${isResolved ? 'View Solution' : 'Solve Doubt'}
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  formatTime24To12(time24) {
    if (!time24 || !time24.includes(":")) return time24;
    const [hStr, mStr] = time24.split(":");
    let h = parseInt(hStr, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${String(h).padStart(2, "0")}:${mStr} ${ampm}`;
  }

  approveAppointment(id) {
    const apt = this.data.appointments.find(a => a.id === id);
    if (!apt) return;

    const timeInput = document.getElementById(`schedule-time-${id}`);
    const rawTime = timeInput ? timeInput.value : "15:00";
    if (!rawTime) {
      this.showToast("Please pick a time for this appointment.", "error");
      return;
    }

    apt.timeSlot = this.formatTime24To12(rawTime);
    apt.status = "confirmed";
    this.saveState();
    this.updateBadges();
    this.renderFacultyDashboard();
    this.showToast(`Approved & scheduled for ${apt.date} at ${apt.timeSlot}!`, "success");
  }

  cancelAppointment(id) {
    const apt = this.data.appointments.find(a => a.id === id);
    if (!apt) return;

    if (this.data.currentUser.role === "faculty") {
      apt.status = "cancelled";
      apt.cancelledBy = "faculty";
      this.data.notifications = this.data.notifications || [];
      this.data.notifications.unshift({
        id: "ntf_" + Date.now(),
        type: "cancelled",
        message: `Your appointment "${apt.subject}" with ${apt.teacherName} on ${apt.date} was cancelled by faculty.`,
        read: false
      });
      this.saveState();
      this.updateBadges();
      this.renderFacultyDashboard();
      this.showToast("Appointment cancelled. Student will see a notice.", "info");
    } else {
      this.data.appointments = this.data.appointments.filter(a => a.id !== id);
      this.saveState();
      this.updateBadges();
      this.renderStudentActivity();
      this.showToast("Appointment removed.", "info");
    }
  }

  // ==========================================
  // DOUBT DETAIL / SOLVE MODAL
  // ==========================================
  openDoubtDetailModal(doubtId) {
    const doubt = this.data.doubts.find(d => d.id === doubtId);
    if (!doubt) return;
    this.currentViewingDoubtId = doubtId;

    const cat = this.data.doubtCategories.find(c => c.id === doubt.category) || { label: doubt.category };
    document.getElementById("detail-category-badge").textContent = cat.label;

    const statusBadge = document.getElementById("detail-status-badge");
    if (doubt.status === "resolved") {
      statusBadge.textContent = "Faculty Solved";
      statusBadge.className = "text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300";
    } else {
      statusBadge.textContent = "Open";
      statusBadge.className = "text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300";
    }

    document.getElementById("detail-meta").textContent = `${doubt.branch} • ${doubt.section} • ${doubt.subject} • ${doubt.createdAt}`;
    document.getElementById("detail-doubt-title").textContent = doubt.title;
    document.getElementById("detail-assigned-teacher").textContent = `Addressed to: ${doubt.teacherName}`;
    document.getElementById("detail-doubt-body").textContent = doubt.description;

    const codeWrap = document.getElementById("detail-code-wrapper");
    const codeEl = document.getElementById("detail-doubt-code");
    if (doubt.codeSnippet) {
      codeWrap.classList.remove("hidden");
      codeEl.textContent = doubt.codeSnippet;
    } else {
      codeWrap.classList.add("hidden");
    }

    const isFaculty = this.data.currentUser.role === "faculty";
    document.getElementById("reply-box-title").textContent = isFaculty ? "Write Faculty Solution" : "Add Follow-up";
    document.getElementById("reply-as-label").textContent = isFaculty ? "(Verified Faculty)" : "(Student)";
    document.getElementById("reply-submit-btn").textContent = isFaculty ? "Publish Solution & Mark Solved" : "Post Reply";

    this.renderDoubtAnswers(doubt);
    const modal = document.getElementById("modal-doubt-details");
    if (modal) {
      modal.classList.remove("hidden");
      modal.classList.add("modal-open");
    }
    if (isFaculty) {
      setTimeout(() => {
        const inp = document.getElementById("detail-reply-input");
        if (inp) inp.focus();
      }, 50);
    }
  }

  renderDoubtAnswers(doubt) {
    document.getElementById("detail-answers-count").textContent = doubt.answers.length;
    const list = document.getElementById("detail-answers-list");

    if (doubt.answers.length === 0) {
      list.innerHTML = `<p class="text-xs text-slate-400 italic">No answers yet.</p>`;
      return;
    }

    list.innerHTML = doubt.answers.map(a => `
      <div class="p-3.5 rounded-xl border ${a.isFaculty ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-200'} space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <div class="flex items-center space-x-2">
            <span class="font-bold text-slate-900">${a.authorName}</span>
            ${a.isFaculty ? `<span class="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">Faculty Verified</span>` : ''}
          </div>
          <span class="text-[11px] text-slate-400">${a.createdAt}</span>
        </div>
        <p class="text-xs sm:text-sm text-slate-700 whitespace-pre-line">${a.text}</p>
      </div>
    `).join("");
  }

  submitDoubtReply() {
    const input = document.getElementById("detail-reply-input");
    if (!input || !input.value.trim() || !this.currentViewingDoubtId) return;

    const doubt = this.data.doubts.find(d => d.id === this.currentViewingDoubtId);
    if (!doubt) return;

    const isFaculty = this.data.currentUser.role === "faculty";
    doubt.answers.push({
      id: "ans_" + Date.now(),
      authorName: isFaculty ? doubt.teacherName : this.data.currentUser.name,
      isFaculty,
      createdAt: "Just now",
      text: input.value.trim()
    });
    if (isFaculty) doubt.status = "resolved";

    input.value = "";
    this.saveState();
    this.renderDoubtAnswers(doubt);
    this.updateBadges();
    if (isFaculty) {
      this.renderFacultyDashboard();
    } else {
      this.renderStudentDoubts();
      this.renderStudentActivity();
    }
    this.showToast(isFaculty ? "Solution published & doubt marked solved!" : "Reply posted!", "success");
  }

  closeDoubtDetailModal() {
    const modal = document.getElementById("modal-doubt-details");
    if (modal) {
      modal.classList.remove("modal-open");
      modal.classList.add("hidden");
    }
    this.currentViewingDoubtId = null;
  }

  updateBadges() {
    const stuBadge = document.getElementById("activity-badge-count");
    const totalActivity = this.data.appointments.length + this.data.doubts.length;
    if (stuBadge) {
      stuBadge.textContent = totalActivity;
      stuBadge.classList.toggle("hidden", totalActivity === 0);
    }

    const pendingApts = this.data.appointments.filter(a => a.status === "pending").length;
    const facPendingBadge = document.getElementById("fac-pending-badge");
    if (facPendingBadge) {
      facPendingBadge.textContent = pendingApts;
      facPendingBadge.classList.toggle("hidden", pendingApts === 0);
    }

    const openDoubts = this.data.doubts.filter(d => d.status === "open").length;
    const facDoubtsBadge = document.getElementById("fac-open-doubts-badge");
    if (facDoubtsBadge) {
      facDoubtsBadge.textContent = openDoubts;
      facDoubtsBadge.classList.toggle("hidden", openDoubts === 0);
    }
  }

  // ==========================================
  // TOASTS
  // ==========================================
  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast-item toast-${type}`;
    let icon = "fa-circle-info text-sky-600";
    if (type === "success") icon = "fa-circle-check text-emerald-600";
    if (type === "error") icon = "fa-circle-xmark text-rose-600";

    toast.innerHTML = `
      <i class="fa-solid ${icon} text-base mt-0.5 shrink-0"></i>
      <p class="flex-1 text-xs font-medium text-slate-800">${message}</p>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 250);
    }, 3500);
  }
}

let app;
document.addEventListener("DOMContentLoaded", () => {
  app = new AfterClassApp();
});
