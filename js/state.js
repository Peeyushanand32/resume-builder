// CareerCraft Centralized State Management

const DEFAULT_RESUME_DATA = {
  personal: {
    fullName: "Alex Rivera",
    jobTitle: "Senior Product Designer",
    email: "alex.rivera@email.com",
    phone: "+1 (555) 012-3456",
    location: "New York, NY",
    website: "https://alexrivera.design",
    linkedin: "linkedin.com/in/alexrivera"
  },
  summary: "Strategic Product Designer with over 8 years of experience building scalable design systems and intuitive user interfaces for Fortune 500 tech companies. Proven track record of increasing user engagement by 40% through data-driven UX iterations and cross-functional collaboration.",
  experience: [
    {
      id: "exp-1",
      jobTitle: "Senior Product Designer",
      company: "TechNova Systems",
      location: "New York, NY",
      startDate: "2020",
      endDate: "Present",
      description: "Led the redesign of an enterprise cloud dashboard, reducing task completion time by 25% for 50,000+ active daily users.\nMentored 4 junior designers and established a unified design system accelerating dev velocity by 30%."
    },
    {
      id: "exp-2",
      jobTitle: "UX Designer",
      company: "Creative Pulse Agency",
      location: "San Francisco, CA",
      startDate: "2017",
      endDate: "2020",
      description: "Executed end-to-end design for 12+ high-profile client projects in fintech and healthcare.\nFacilitated stakeholder workshops and conducted over 100 usability testing sessions to validate core features."
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "BFA in Communication Design",
      school: "Rhode Island School of Design",
      location: "Providence, RI",
      startDate: "2012",
      endDate: "2016",
      description: "Graduated with Honors. President of UX & Digital Media Student Chapter."
    }
  ],
  skills: [
    "Product Strategy",
    "Design Systems",
    "User Research",
    "Figma & Prototyping",
    "React & CSS",
    "Accessibility (WCAG)",
    "Agile / Scrum"
  ],
  customSections: [
    {
      id: "cust-1",
      title: "Certifications & Languages",
      content: "Certified Scrum Product Owner (CSPO) • English (Native) • Spanish (Professional)"
    }
  ],
  settings: {
    templateId: "professional", // professional, modern, minimalist, creative, executive, academic
    themeColor: "#003fb1",
    fontFamily: "Inter" // Inter, Source Serif 4, Outfit
  }
};

class ResumeStore {
  constructor() {
    this.listeners = [];
    this.userListeners = [];
    this.data = this.loadFromStorage() || JSON.parse(JSON.stringify(DEFAULT_RESUME_DATA));
    this.user = this.loadUserFromStorage() || null;
  }

  loadFromStorage() {
    try {
      const saved = localStorage.getItem("careercraft_resume_data");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.warn("Unable to load from localStorage", e);
      return null;
    }
  }

  loadUserFromStorage() {
    try {
      const saved = localStorage.getItem("careercraft_user");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.warn("Unable to load user from localStorage", e);
      return null;
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem("careercraft_resume_data", JSON.stringify(this.data));
      this.showSaveIndicator();
    } catch (e) {
      console.warn("Unable to save to localStorage", e);
    }
  }

  showSaveIndicator() {
    const statusEl = document.getElementById("save-status");
    if (statusEl) {
      statusEl.textContent = "Saved";
      statusEl.classList.remove("opacity-0");
      setTimeout(() => statusEl.classList.add("opacity-0"), 2000);
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  subscribeUser(listener) {
    this.userListeners.push(listener);
    return () => {
      this.userListeners = this.userListeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.saveToStorage();
    this.listeners.forEach(listener => listener(this.data));
  }

  notifyUser() {
    if (this.user) {
      localStorage.setItem("careercraft_user", JSON.stringify(this.user));
    } else {
      localStorage.removeItem("careercraft_user");
    }
    this.userListeners.forEach(listener => listener(this.user));
  }

  get() {
    return this.data;
  }

  getUser() {
    return this.user;
  }

  loginUser(userData) {
    this.user = {
      name: userData.name || "Google User",
      email: userData.email || "user@gmail.com",
      picture: userData.picture || "https://lh3.googleusercontent.com/a/default-user=s96-c",
      loggedInAt: new Date().toISOString()
    };
    
    // Auto populate personal data if name or email is empty/default
    if (!this.data.personal.fullName || this.data.personal.fullName === "Alex Rivera") {
      this.data.personal.fullName = this.user.name;
    }
    if (!this.data.personal.email || this.data.personal.email === "alex.rivera@email.com") {
      this.data.personal.email = this.user.email;
    }

    this.notifyUser();
    this.notify();
  }

  logoutUser() {
    this.user = null;
    this.notifyUser();
  }

  updatePersonal(personalData) {
    this.data.personal = { ...this.data.personal, ...personalData };
    this.notify();
  }

  updateSummary(summaryText) {
    this.data.summary = summaryText;
    this.notify();
  }

  // Experience methods
  addExperience() {
    const newExp = {
      id: "exp-" + Date.now(),
      jobTitle: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      description: ""
    };
    this.data.experience.push(newExp);
    this.notify();
    return newExp.id;
  }

  updateExperience(id, field, value) {
    const item = this.data.experience.find(e => e.id === id);
    if (item) {
      item[field] = value;
      this.notify();
    }
  }

  removeExperience(id) {
    this.data.experience = this.data.experience.filter(e => e.id !== id);
    this.notify();
  }

  // Education methods
  addEducation() {
    const newEdu = {
      id: "edu-" + Date.now(),
      degree: "",
      school: "",
      location: "",
      startDate: "",
      endDate: "",
      description: ""
    };
    this.data.education.push(newEdu);
    this.notify();
    return newEdu.id;
  }

  updateEducation(id, field, value) {
    const item = this.data.education.find(e => e.id === id);
    if (item) {
      item[field] = value;
      this.notify();
    }
  }

  removeEducation(id) {
    this.data.education = this.data.education.filter(e => e.id !== id);
    this.notify();
  }

  // Skill methods
  addSkill(skillName) {
    if (skillName && !this.data.skills.includes(skillName)) {
      this.data.skills.push(skillName);
      this.notify();
    }
  }

  removeSkill(skillName) {
    this.data.skills = this.data.skills.filter(s => s !== skillName);
    this.notify();
  }

  // Custom Section methods
  addCustomSection(title = "Additional Section", content = "") {
    const newSec = {
      id: "cust-" + Date.now(),
      title: title,
      content: content
    };
    this.data.customSections.push(newSec);
    this.notify();
    return newSec.id;
  }

  updateCustomSection(id, field, value) {
    const item = this.data.customSections.find(c => c.id === id);
    if (item) {
      item[field] = value;
      this.notify();
    }
  }

  removeCustomSection(id) {
    this.data.customSections = this.data.customSections.filter(c => c.id !== id);
    this.notify();
  }

  // Settings
  setTemplate(templateId) {
    this.data.settings.templateId = templateId;
    this.notify();
  }

  setThemeColor(color) {
    this.data.settings.themeColor = color;
    this.notify();
  }

  setFontFamily(font) {
    this.data.settings.fontFamily = font;
    this.notify();
  }

  // Reset or Load Sample
  loadSampleData() {
    this.data = JSON.parse(JSON.stringify(DEFAULT_RESUME_DATA));
    this.notify();
  }

  clearData() {
    this.data = {
      personal: { fullName: "", jobTitle: "", email: "", phone: "", location: "", website: "", linkedin: "" },
      summary: "",
      experience: [],
      education: [],
      skills: [],
      customSections: [],
      settings: { ...this.data.settings }
    };
    this.notify();
  }

  // Calculate completion percentage
  getCompletionPercentage() {
    let score = 0;
    const p = this.data.personal;
    if (p.fullName) score += 15;
    if (p.jobTitle) score += 10;
    if (p.email) score += 10;
    if (p.phone) score += 5;
    if (this.data.summary && this.data.summary.length > 20) score += 15;
    if (this.data.experience.length > 0) score += 25;
    if (this.data.education.length > 0) score += 10;
    if (this.data.skills.length > 0) score += 10;
    return Math.min(100, score);
  }
}

window.store = new ResumeStore();
