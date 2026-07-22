// CareerCraft Application Controller & Event Bindings

document.addEventListener("DOMContentLoaded", () => {
  const store = window.store;

  // View Navigation Elements
  const views = {
    landing: document.getElementById("view-landing"),
    templates: document.getElementById("view-templates"),
    editor: document.getElementById("view-editor"),
    export: document.getElementById("view-export")
  };

  // Switch Active View with Authentication Enforcer
  window.switchView = function(viewName) {
    const user = store.getUser();
    
    // REQUIRE LOGIN: Restrict Templates, Editor, and Export views without Google login
    if (!user && (viewName === 'templates' || viewName === 'editor' || viewName === 'export')) {
      toggleGoogleModal(true, "🔒 Access Restricted! Bina login kiye permission nahi hai. Google se Sign In karein!");
      return;
    }

    Object.keys(views).forEach(key => {
      if (views[key]) {
        if (key === viewName) {
          views[key].classList.remove("hidden");
        } else {
          views[key].classList.add("hidden");
        }
      }
    });

    // Highlight nav link
    document.querySelectorAll(".nav-link").forEach(link => {
      if (link.dataset.view === viewName) {
        link.classList.add("text-primary", "font-bold", "border-b-2", "border-primary");
        link.classList.remove("text-secondary");
      } else {
        link.classList.remove("text-primary", "font-bold", "border-b-2", "border-primary");
        link.classList.add("text-secondary");
      }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Render Preview when switching view
    renderLivePreview();
  };

  // Bind Navbar Navigation
  document.querySelectorAll("[data-nav-target]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = btn.getAttribute("data-nav-target");
      if (target) window.switchView(target);
    });
  });

  // Editor Tab Navigation
  const editorTabs = document.querySelectorAll(".editor-tab-btn");
  const editorSections = document.querySelectorAll(".editor-section");

  window.switchEditorTab = function(tabName) {
    editorTabs.forEach(btn => {
      if (btn.dataset.tab === tabName) {
        btn.classList.add("bg-primary-container", "text-on-primary-container");
        btn.classList.remove("text-on-surface-variant", "hover:bg-secondary-container");
      } else {
        btn.classList.remove("bg-primary-container", "text-on-primary-container");
        btn.classList.add("text-on-surface-variant", "hover:bg-secondary-container");
      }
    });

    editorSections.forEach(sec => {
      if (sec.id === `editor-section-${tabName}`) {
        sec.classList.remove("hidden");
      } else {
        sec.classList.add("hidden");
      }
    });
  };

  editorTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      switchEditorTab(tab.dataset.tab);
    });
  });

  // Form Input Bindings (Personal & Summary)
  const personalInputs = {
    fullName: document.getElementById("input-fullName"),
    jobTitle: document.getElementById("input-jobTitle"),
    email: document.getElementById("input-email"),
    phone: document.getElementById("input-phone"),
    location: document.getElementById("input-location"),
    website: document.getElementById("input-website"),
    linkedin: document.getElementById("input-linkedin")
  };

  const summaryInput = document.getElementById("input-summary");

  // Profile Photo Upload Handlers
  const photoFileInput = document.getElementById("input-photo-file");
  const btnUploadPhoto = document.getElementById("btn-upload-photo");
  const btnRemovePhoto = document.getElementById("btn-remove-photo");
  const photoPreviewImg = document.getElementById("photo-preview-img");
  const photoPreviewIcon = document.getElementById("photo-preview-icon");

  if (btnUploadPhoto && photoFileInput) {
    btnUploadPhoto.addEventListener("click", () => photoFileInput.click());
  }

  if (photoFileInput) {
    photoFileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          store.updatePersonal({ photo: event.target.result });
          populateFormFromState();
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (btnRemovePhoto) {
    btnRemovePhoto.addEventListener("click", () => {
      store.updatePersonal({ photo: null });
      if (photoFileInput) photoFileInput.value = "";
      populateFormFromState();
    });
  }

  // Populate Inputs from Store State
  function populateFormFromState() {
    const data = store.get();
    const p = data.personal || {};
    
    if (personalInputs.fullName) personalInputs.fullName.value = p.fullName || "";
    if (personalInputs.jobTitle) personalInputs.jobTitle.value = p.jobTitle || "";
    if (personalInputs.email) personalInputs.email.value = p.email || "";
    if (personalInputs.phone) personalInputs.phone.value = p.phone || "";
    if (personalInputs.location) personalInputs.location.value = p.location || "";
    if (personalInputs.website) personalInputs.website.value = p.website || "";
    if (personalInputs.linkedin) personalInputs.linkedin.value = p.linkedin || "";
    if (summaryInput) summaryInput.value = data.summary || "";

    // Update Photo preview UI
    if (p.photo) {
      if (photoPreviewImg) {
        photoPreviewImg.src = p.photo;
        photoPreviewImg.classList.remove("hidden");
      }
      if (photoPreviewIcon) photoPreviewIcon.classList.add("hidden");
      if (btnRemovePhoto) btnRemovePhoto.classList.remove("hidden");
    } else {
      if (photoPreviewImg) {
        photoPreviewImg.src = "";
        photoPreviewImg.classList.add("hidden");
      }
      if (photoPreviewIcon) photoPreviewIcon.classList.remove("hidden");
      if (btnRemovePhoto) btnRemovePhoto.classList.add("hidden");
    }

    renderExperienceList();
    renderEducationList();
    renderSkillList();
    renderCustomSectionList();
    updateProgress();
  }

  // Bind Input Event Listeners for Personal Info
  Object.keys(personalInputs).forEach(key => {
    const el = personalInputs[key];
    if (el) {
      el.addEventListener("input", (e) => {
        store.updatePersonal({ [key]: e.target.value });
      });
    }
  });

  if (summaryInput) {
    summaryInput.addEventListener("input", (e) => {
      store.updateSummary(e.target.value);
    });
  }

  // Experience Dynamic List Builder
  const expContainer = document.getElementById("experience-list-container");
  const addExpBtn = document.getElementById("btn-add-experience");

  function renderExperienceList() {
    if (!expContainer) return;
    const items = store.get().experience || [];
    
    expContainer.innerHTML = items.map((exp, index) => `
      <div class="p-6 bg-white border border-outline-variant rounded-xl space-y-4 group hover:border-primary-container transition-all" data-id="${exp.id}">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100">
          <span class="font-bold text-sm text-gray-500">Experience #${index + 1}</span>
          <button class="btn-delete-exp text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors text-xs font-semibold flex items-center gap-1" data-id="${exp.id}">
            <span class="material-symbols-outlined text-[16px]">delete</span> Delete
          </button>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">Job Title</label>
            <input type="text" value="${exp.jobTitle || ''}" placeholder="e.g. Senior Software Engineer" 
              class="exp-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${exp.id}" data-field="jobTitle">
          </div>
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">Company</label>
            <input type="text" value="${exp.company || ''}" placeholder="e.g. Google" 
              class="exp-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${exp.id}" data-field="company">
          </div>
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">Start Date</label>
            <input type="text" value="${exp.startDate || ''}" placeholder="e.g. Jan 2021" 
              class="exp-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${exp.id}" data-field="startDate">
          </div>
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">End Date</label>
            <input type="text" value="${exp.endDate || ''}" placeholder="e.g. Present" 
              class="exp-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${exp.id}" data-field="endDate">
          </div>
          <div class="col-span-2 space-y-1">
            <label class="text-xs font-semibold text-gray-600">Location</label>
            <input type="text" value="${exp.location || ''}" placeholder="e.g. Mountain View, CA" 
              class="exp-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${exp.id}" data-field="location">
          </div>
          <div class="col-span-2 space-y-1">
            <label class="text-xs font-semibold text-gray-600">Description & Accomplishments (bullet points supported)</label>
            <textarea rows="3" placeholder="• Led key initiatives resulting in X% improvement..." 
              class="exp-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${exp.id}" data-field="description">${exp.description || ''}</textarea>
          </div>
        </div>
      </div>
    `).join('');

    // Bind event listeners
    expContainer.querySelectorAll(".exp-input").forEach(inp => {
      inp.addEventListener("input", (e) => {
        store.updateExperience(e.target.dataset.id, e.target.dataset.field, e.target.value);
      });
    });

    expContainer.querySelectorAll(".btn-delete-exp").forEach(btn => {
      btn.addEventListener("click", () => {
        store.removeExperience(btn.dataset.id);
        renderExperienceList();
      });
    });
  }

  if (addExpBtn) {
    addExpBtn.addEventListener("click", () => {
      const newId = store.addExperience();
      renderExperienceList();
      const el = expContainer.querySelector(`[data-id="${newId}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input');
        if (input) input.focus();
      }
    });
  }

  // Education Dynamic List Builder
  const eduContainer = document.getElementById("education-list-container");
  const addEduBtn = document.getElementById("btn-add-education");

  function renderEducationList() {
    if (!eduContainer) return;
    const items = store.get().education || [];

    eduContainer.innerHTML = items.map((edu, index) => `
      <div class="p-6 bg-white border border-outline-variant rounded-xl space-y-4 group hover:border-primary-container transition-all" data-id="${edu.id}">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100">
          <span class="font-bold text-sm text-gray-500">Education #${index + 1}</span>
          <button class="btn-delete-edu text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors text-xs font-semibold flex items-center gap-1" data-id="${edu.id}">
            <span class="material-symbols-outlined text-[16px]">delete</span> Delete
          </button>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">Degree / Certificate</label>
            <input type="text" value="${edu.degree || ''}" placeholder="e.g. BS in Computer Science" 
              class="edu-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${edu.id}" data-field="degree">
          </div>
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">School / University</label>
            <input type="text" value="${edu.school || ''}" placeholder="e.g. Stanford University" 
              class="edu-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${edu.id}" data-field="school">
          </div>
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">Start Date</label>
            <input type="text" value="${edu.startDate || ''}" placeholder="e.g. 2016" 
              class="edu-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${edu.id}" data-field="startDate">
          </div>
          <div class="col-span-2 sm:col-span-1 space-y-1">
            <label class="text-xs font-semibold text-gray-600">End Date</label>
            <input type="text" value="${edu.endDate || ''}" placeholder="e.g. 2020" 
              class="edu-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
              data-id="${edu.id}" data-field="endDate">
          </div>
        </div>
      </div>
    `).join('');

    eduContainer.querySelectorAll(".edu-input").forEach(inp => {
      inp.addEventListener("input", (e) => {
        store.updateEducation(e.target.dataset.id, e.target.dataset.field, e.target.value);
      });
    });

    eduContainer.querySelectorAll(".btn-delete-edu").forEach(btn => {
      btn.addEventListener("click", () => {
        store.removeEducation(btn.dataset.id);
        renderEducationList();
      });
    });
  }

  if (addEduBtn) {
    addEduBtn.addEventListener("click", () => {
      const newId = store.addEducation();
      renderEducationList();
      const el = eduContainer.querySelector(`[data-id="${newId}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = el.querySelector('input');
        if (input) input.focus();
      }
    });
  }

  // Skills Manager
  const skillContainer = document.getElementById("skills-chip-container");
  const skillInput = document.getElementById("input-new-skill");
  const addSkillBtn = document.getElementById("btn-add-skill");

  function renderSkillList() {
    if (!skillContainer) return;
    const skills = store.get().skills || [];

    skillContainer.innerHTML = skills.map(skill => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 text-gray-800 rounded-full text-xs font-semibold shadow-xs">
        ${skill}
        <button class="btn-remove-skill text-gray-400 hover:text-red-500 transition-colors" data-skill="${skill}">
          <span class="material-symbols-outlined text-[14px]">close</span>
        </button>
      </span>
    `).join('');

    skillContainer.querySelectorAll(".btn-remove-skill").forEach(btn => {
      btn.addEventListener("click", () => {
        store.removeSkill(btn.dataset.skill);
        renderSkillList();
      });
    });
  }

  function handleAddSkill() {
    if (skillInput && skillInput.value.trim()) {
      store.addSkill(skillInput.value.trim());
      skillInput.value = "";
      renderSkillList();
    }
  }

  if (addSkillBtn) addSkillBtn.addEventListener("click", handleAddSkill);
  if (skillInput) {
    skillInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddSkill();
      }
    });
  }

  // Custom Sections Manager
  const customContainer = document.getElementById("custom-list-container");
  const addCustomBtn = document.getElementById("btn-add-custom");

  function renderCustomSectionList() {
    if (!customContainer) return;
    const items = store.get().customSections || [];

    customContainer.innerHTML = items.map((cust, index) => `
      <div class="p-6 bg-white border border-outline-variant rounded-xl space-y-4 hover:border-primary-container transition-all" data-id="${cust.id}">
        <div class="flex justify-between items-center pb-2 border-b border-gray-100">
          <input type="text" value="${cust.title || ''}" placeholder="Section Title (e.g. Projects / Languages / Awards)" 
            class="custom-input font-bold text-sm text-gray-900 bg-transparent border-b border-gray-200 focus:border-primary focus:outline-none w-2/3"
            data-id="${cust.id}" data-field="title">
          <button class="btn-delete-custom text-red-500 hover:bg-red-50 p-1.5 rounded transition-colors text-xs font-semibold flex items-center gap-1" data-id="${cust.id}">
            <span class="material-symbols-outlined text-[16px]">delete</span> Delete
          </button>
        </div>
        <textarea rows="3" placeholder="Content details..." 
          class="custom-input w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:border-primary focus:outline-none"
          data-id="${cust.id}" data-field="content">${cust.content || ''}</textarea>
      </div>
    `).join('');

    customContainer.querySelectorAll(".custom-input").forEach(inp => {
      inp.addEventListener("input", (e) => {
        store.updateCustomSection(e.target.dataset.id, e.target.dataset.field, e.target.value);
      });
    });

    customContainer.querySelectorAll(".btn-delete-custom").forEach(btn => {
      btn.addEventListener("click", () => {
        store.removeCustomSection(btn.dataset.id);
        renderCustomSectionList();
      });
    });
  }

  function addCustomSection(title, content) {
    const newId = store.addCustomSection(title, content);
    renderCustomSectionList();
    const el = customContainer.querySelector(`[data-id="${newId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const input = el.querySelector('input');
      if (input) input.focus();
    }
  }

  if (addCustomBtn) {
    addCustomBtn.addEventListener("click", () => {
      addCustomSection();
    });
  }

  // Quick Preset Section Buttons
  document.querySelectorAll(".btn-preset-section").forEach(btn => {
    btn.addEventListener("click", () => {
      const title = btn.getAttribute("data-title");
      const content = btn.getAttribute("data-content");
      addCustomSection(title, content);
    });
  });

  // Progress Bar update
  function updateProgress() {
    const pct = store.getCompletionPercentage();
    const bars = document.querySelectorAll(".completion-bar");
    const texts = document.querySelectorAll(".completion-text");

    bars.forEach(b => b.style.width = `${pct}%`);
    texts.forEach(t => t.textContent = `${pct}%`);
  }

  // Render Scaled Real HTML Previews for All Grid Cards in Templates View
  function renderTemplateGridPreviews() {
    const data = store.get();
    document.querySelectorAll("#view-templates [data-template-id]").forEach(card => {
      const templateId = card.getAttribute("data-template-id");
      const previewBox = card.querySelector(".relative.aspect-\\[3\\/4\\]");
      if (previewBox && window.ResumeTemplates) {
        try {
          const previewData = {
            ...data,
            settings: { ...data.settings, templateId: templateId }
          };
          const rawHtml = window.ResumeTemplates.render(previewData);
          previewBox.innerHTML = `
            <div class="w-[210mm] h-[297mm] origin-top-left scale-[0.22] sm:scale-[0.24] pointer-events-none select-none bg-white overflow-hidden shadow-sm rounded">
              ${rawHtml}
            </div>
          `;
        } catch (e) {
          console.warn("Mini preview render error for template:", templateId, e);
        }
      }
    });
  }

  // Live Resume Preview Render
  function renderLivePreview() {
    const data = store.get();
    let html = '';
    try {
      html = window.ResumeTemplates.render(data);
    } catch(err) {
      console.error("Error rendering resume template:", err);
      html = `<div class="p-8 text-red-600 bg-red-50 border border-red-200 rounded-xl font-mono text-xs">Error rendering template: ${err.message}</div>`;
    }

    // Target elements
    const editorPreview = document.getElementById("editor-live-preview");
    const exportPreview = document.getElementById("export-live-preview");

    if (editorPreview) editorPreview.innerHTML = html;
    if (exportPreview) exportPreview.innerHTML = html;

    // Sync dropdown selections with current template
    const templateSelectEl = document.getElementById("select-editor-template");
    if (templateSelectEl && data.settings?.templateId) {
      templateSelectEl.value = data.settings.templateId;
    }

    const fontSelectEl = document.getElementById("select-editor-font");
    if (fontSelectEl && data.settings?.fontFamily) {
      fontSelectEl.value = data.settings.fontFamily;
    }

    renderTemplateGridPreviews();
    updateProgress();
  }

  // Subscribe state store to re-render preview automatically
  store.subscribe((data) => {
    renderLivePreview();
  });

  // GOOGLE AUTHENTICATION LOGIC
  const googleAuthModal = document.getElementById("google-auth-modal");
  const btnOpenGoogleLogin = document.getElementById("btn-open-google-login");
  const btnCloseGoogleModal = document.getElementById("btn-close-google-modal");
  const btnDemoGoogleLogin = document.getElementById("btn-demo-google-login");
  const btnUserLogout = document.getElementById("btn-user-logout");
  const userProfileBadge = document.getElementById("user-profile-badge");
  const userAvatarImg = document.getElementById("user-avatar-img");
  const userDisplayName = document.getElementById("user-display-name");
  const userDisplayEmail = document.getElementById("user-display-email");

  const authGateNotice = document.getElementById("auth-gate-notice");
  const authGateNoticeText = document.getElementById("auth-gate-notice-text");

  function toggleGoogleModal(show, noticeMsg) {
    if (googleAuthModal) {
      if (show) {
        googleAuthModal.classList.remove("hidden");
        if (noticeMsg && authGateNotice) {
          if (authGateNoticeText) authGateNoticeText.textContent = noticeMsg;
          authGateNotice.classList.remove("hidden");
        } else if (authGateNotice) {
          authGateNotice.classList.add("hidden");
        }
      } else {
        googleAuthModal.classList.add("hidden");
        if (authGateNotice) authGateNotice.classList.add("hidden");
      }
    }
  }

  if (btnOpenGoogleLogin) {
    btnOpenGoogleLogin.addEventListener("click", () => toggleGoogleModal(true));
  }
  if (btnCloseGoogleModal) {
    btnCloseGoogleModal.addEventListener("click", () => toggleGoogleModal(false));
  }

  // Update Navigation UI when user login state changes
  function updateAuthUserUI(user) {
    if (user) {
      if (btnOpenGoogleLogin) btnOpenGoogleLogin.classList.add("hidden");
      if (userProfileBadge) {
        userProfileBadge.classList.remove("hidden");
        userProfileBadge.classList.add("flex");
      }
      if (userAvatarImg) userAvatarImg.src = user.picture;
      if (userDisplayName) userDisplayName.textContent = user.name;
      if (userDisplayEmail) userDisplayEmail.textContent = user.email;

      // Update form inputs if empty or default
      populateFormFromState();
    } else {
      if (btnOpenGoogleLogin) btnOpenGoogleLogin.classList.remove("hidden");
      if (userProfileBadge) {
        userProfileBadge.classList.add("hidden");
        userProfileBadge.classList.remove("flex");
      }
    }
  }

  store.subscribeUser(updateAuthUserUI);

  // Demo Google Login
  if (btnDemoGoogleLogin) {
    btnDemoGoogleLogin.addEventListener("click", () => {
      store.loginUser({
        name: "Rahul Sharma",
        email: "rahul.sharma@gmail.com",
        picture: "https://lh3.googleusercontent.com/a/ACg8ocI8Y8vP5x7a30Jv5N1a5F1b5C0-user=s96-c"
      });
      toggleGoogleModal(false);
    });
  }

  if (btnUserLogout) {
    btnUserLogout.addEventListener("click", () => {
      store.logoutUser();
      window.switchView("landing");
      toggleGoogleModal(true, "🔒 You have signed out. Please sign in with Google to continue.");
    });
  }

  // Global Google Identity Services Callback
  window.handleGoogleSignInCredential = function(response) {
    try {
      // Decode JWT token payload
      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      const payload = JSON.parse(jsonPayload);
      store.loginUser({
        name: payload.name || "Google User",
        email: payload.email || "user@gmail.com",
        picture: payload.picture || "https://lh3.googleusercontent.com/a/default-user=s96-c"
      });
      toggleGoogleModal(false);
    } catch (e) {
      console.warn("Failed to decode Google Credential JWT", e);
    }
  };

  // Initialize Google GIS rendering with user's Google Client ID
  function initGoogleGIS() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.initialize({
        client_id: "635676239873-gc7suigkr796er1q9nm45fcb4lbk07q6.apps.googleusercontent.com",
        callback: window.handleGoogleSignInCredential
      });
      const gsiBtnTarget = document.getElementById("google-gsi-button");
      if (gsiBtnTarget) {
        window.google.accounts.id.renderButton(gsiBtnTarget, {
          theme: "outline",
          size: "large",
          width: 260,
          text: "continue_with"
        });
      }
    }
  }

  // Try initializing GIS when SDK script completes loading
  setTimeout(initGoogleGIS, 800);

  // Initial Auth Check
  updateAuthUserUI(store.getUser());

  // Template Search & Category Filter Logic
  const templateSearchInput = document.getElementById("template-search-input");
  const templateFilterBtns = document.querySelectorAll(".template-filter-btn");

  function filterTemplates() {
    const query = (templateSearchInput ? templateSearchInput.value : "").toLowerCase().trim();
    const activeCategoryBtn = document.querySelector(".template-filter-btn.active");
    const category = activeCategoryBtn ? activeCategoryBtn.getAttribute("data-category") : "all";

    document.querySelectorAll("#view-templates [data-template-id]").forEach(card => {
      const templateId = card.getAttribute("data-template-id").toLowerCase();
      const text = card.textContent.toLowerCase();

      let categoryMatch = true;
      if (category === "pdf") {
        categoryMatch = templateId.startsWith("pdf_template_") || templateId === "digital_marketing_bw" || templateId === "graphic_contrast" || templateId === "minimal_arch" || templateId === "timeline_dots" || templateId === "clean_editorial";
      } else if (category !== "all") {
        categoryMatch = templateId.includes(category) || text.includes(category);
      }

      const searchMatch = !query || templateId.includes(query) || text.includes(query);

      if (categoryMatch && searchMatch) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  }

  if (templateSearchInput) {
    templateSearchInput.addEventListener("input", filterTemplates);
  }

  templateFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      templateFilterBtns.forEach(b => {
        b.classList.remove("active", "bg-primary", "text-white");
        b.classList.add("bg-white", "text-gray-700", "hover:bg-gray-100", "border", "border-gray-300");
      });
      btn.classList.add("active", "bg-primary", "text-white");
      btn.classList.remove("bg-white", "text-gray-700", "hover:bg-gray-100", "border", "border-gray-300");
      filterTemplates();
    });
  });

  // Template Picker Handlers
  document.querySelectorAll("[data-template-id]").forEach(card => {
    card.addEventListener("click", () => {
      const templateId = card.getAttribute("data-template-id");
      store.setTemplate(templateId);
      window.switchView("editor");
    });
  });

  // Template selector inside editor toolbar
  const templateSelectEl = document.getElementById("select-editor-template");
  if (templateSelectEl) {
    templateSelectEl.addEventListener("change", (e) => {
      store.setTemplate(e.target.value);
    });
  }

  // Theme color picker inside editor
  document.querySelectorAll(".color-swatch").forEach(swatch => {
    swatch.addEventListener("click", () => {
      const color = swatch.getAttribute("data-color");
      store.setThemeColor(color);
    });
  });

  // Font family selector
  const fontSelectEl = document.getElementById("select-editor-font");
  if (fontSelectEl) {
    fontSelectEl.addEventListener("change", (e) => {
      store.setFontFamily(e.target.value);
    });
  }

  // Action Buttons (Load Sample Data, Clear Data, Print/PDF, JSON Export)
  const btnLoadSample = document.getElementById("btn-load-sample");
  const btnClearData = document.getElementById("btn-clear-data");
  const btnDownloadPdf = document.querySelectorAll(".btn-download-pdf");
  const btnExportJson = document.getElementById("btn-export-json");

  if (btnLoadSample) {
    btnLoadSample.addEventListener("click", () => {
      if (confirm("Load sample demonstration resume data?")) {
        store.loadSampleData();
        populateFormFromState();
      }
    });
  }

  if (btnClearData) {
    btnClearData.addEventListener("click", () => {
      if (confirm("Clear all resume fields?")) {
        store.clearData();
        populateFormFromState();
      }
    });
  }

  // Direct PDF Download Handler using html2pdf / print fallback
  const btnDirectDownloadPdf = document.getElementById("btn-direct-download-pdf");

  function handleDirectPdfDownload() {
    const element = document.getElementById("export-live-preview") || document.getElementById("editor-live-preview");
    if (!element) return;

    const data = store.get();
    const candidateName = data.personal?.fullName || "Resume";
    const filename = `${candidateName.trim().replace(/\s+/g, '_')}_Resume.pdf`;

    if (window.html2pdf) {
      const targetElement = element.firstElementChild || element;
      const opt = {
        margin:       [0, 0, 0, 0],
        filename:     filename,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      window.html2pdf().set(opt).from(targetElement).save();
    } else {
      window.print();
    }
  }

  if (btnDirectDownloadPdf) {
    btnDirectDownloadPdf.addEventListener("click", handleDirectPdfDownload);
  }

  btnDownloadPdf.forEach(btn => {
    btn.addEventListener("click", () => {
      window.print();
    });
  });

  if (btnExportJson) {
    btnExportJson.addEventListener("click", () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(store.get(), null, 2));
      const downloadAnchor = document.createElement("a");
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `resume_${Date.now()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    });
  }

  // Initial Load Setup
  populateFormFromState();
  renderLivePreview();
});
