// CareerCraft Template Render Engine
// Renders HTML for 50+ PDF resume design styles from resume 2.pdf and PDF collection

const ResumeTemplates = {
  // Helper to escape HTML string safely
  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  },

  // Format bullet text into <ul> <li> elements
  renderBullets(text) {
    if (!text) return '';
    const lines = String(text).split('\n').filter(l => l.trim().length > 0);
    if (lines.length === 0) return '';
    if (lines.length === 1 && !lines[0].startsWith('•') && !lines[0].startsWith('-')) {
      return `<p class="leading-relaxed text-sm">${this.escapeHtml(lines[0])}</p>`;
    }
    return `
      <ul class="list-disc list-outside ml-4 space-y-1.5 text-sm">
        ${lines.map(line => {
          const cleaned = line.replace(/^[•\-\*]\s*/, '');
          return `<li>${this.escapeHtml(cleaned)}</li>`;
        }).join('')}
      </ul>
    `;
  },

  // 1. PROFESSIONAL TEMPLATE
  renderProfessional(data) {
    const p = data.personal || {};
    const color = data.settings?.themeColor || '#003fb1';
    const font = data.settings?.fontFamily || 'Inter';

    return `
      <div class="a4-sheet font-['${font}'] text-gray-800" style="--primary-color: ${color}">
        <!-- Header -->
        <header class="border-b-2 pb-6 mb-6" style="border-color: ${color}">
          <div class="flex justify-between items-start">
            <div>
              <h1 class="text-3xl font-bold uppercase tracking-tight" style="color: ${color}">
                ${this.escapeHtml(p.fullName || 'YOUR NAME')}
              </h1>
              <p class="text-lg font-semibold text-gray-600 mt-0.5">
                ${this.escapeHtml(p.jobTitle || 'Professional Title')}
              </p>
            </div>
            <div class="text-right text-xs text-gray-600 space-y-1">
              ${p.email ? `<div><span class="font-medium">Email:</span> ${this.escapeHtml(p.email)}</div>` : ''}
              ${p.phone ? `<div><span class="font-medium">Phone:</span> ${this.escapeHtml(p.phone)}</div>` : ''}
              ${p.location ? `<div><span class="font-medium">Location:</span> ${this.escapeHtml(p.location)}</div>` : ''}
              ${p.linkedin ? `<div><span class="font-medium">LinkedIn:</span> ${this.escapeHtml(p.linkedin)}</div>` : ''}
              ${p.website ? `<div><span class="font-medium">Portfolio:</span> ${this.escapeHtml(p.website)}</div>` : ''}
            </div>
          </div>
        </header>

        <!-- Summary -->
        ${data.summary ? `
          <section class="mb-6">
            <h2 class="text-xs font-bold uppercase tracking-widest mb-2 pb-1 border-b" style="color: ${color}; border-color: #e5e7eb">
              Professional Summary
            </h2>
            <p class="text-sm leading-relaxed text-gray-700">${this.escapeHtml(data.summary)}</p>
          </section>
        ` : ''}

        <!-- Experience -->
        ${data.experience && data.experience.length > 0 ? `
          <section class="mb-6">
            <h2 class="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b" style="color: ${color}; border-color: #e5e7eb">
              Work Experience
            </h2>
            <div class="space-y-4">
              ${data.experience.map(exp => `
                <div>
                  <div class="flex justify-between items-baseline mb-1">
                    <h3 class="text-sm font-bold text-gray-900">
                      ${this.escapeHtml(exp.jobTitle)} <span class="font-normal text-gray-500">at</span> ${this.escapeHtml(exp.company)}
                    </h3>
                    <span class="text-xs text-gray-500 font-medium">${this.escapeHtml(exp.startDate)} — ${this.escapeHtml(exp.endDate)}</span>
                  </div>
                  ${exp.location ? `<div class="text-xs text-gray-500 italic mb-1.5">${this.escapeHtml(exp.location)}</div>` : ''}
                  <div class="text-gray-700">${this.renderBullets(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Education -->
        ${data.education && data.education.length > 0 ? `
          <section class="mb-6">
            <h2 class="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b" style="color: ${color}; border-color: #e5e7eb">
              Education
            </h2>
            <div class="space-y-3">
              ${data.education.map(edu => `
                <div class="flex justify-between items-start">
                  <div>
                    <h3 class="text-sm font-bold text-gray-900">${this.escapeHtml(edu.degree)}</h3>
                    <p class="text-xs text-gray-600">${this.escapeHtml(edu.school)}${edu.location ? `, ${this.escapeHtml(edu.location)}` : ''}</p>
                    ${edu.description ? `<p class="text-xs text-gray-500 mt-1">${this.escapeHtml(edu.description)}</p>` : ''}
                  </div>
                  <span class="text-xs text-gray-500 font-medium">${this.escapeHtml(edu.startDate)} — ${this.escapeHtml(edu.endDate)}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Skills -->
        ${data.skills && data.skills.length > 0 ? `
          <section class="mb-6">
            <h2 class="text-xs font-bold uppercase tracking-widest mb-3 pb-1 border-b" style="color: ${color}; border-color: #e5e7eb">
              Core Competencies & Skills
            </h2>
            <div class="flex flex-wrap gap-2">
              ${data.skills.map(skill => `
                <span class="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded border border-gray-200">
                  ${this.escapeHtml(skill)}
                </span>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Custom Sections -->
        ${data.customSections && data.customSections.length > 0 ? data.customSections.map(cust => `
          <section class="mb-6">
            <h2 class="text-xs font-bold uppercase tracking-widest mb-2 pb-1 border-b" style="color: ${color}; border-color: #e5e7eb">
              ${this.escapeHtml(cust.title)}
            </h2>
            <p class="text-sm leading-relaxed text-gray-700">${this.escapeHtml(cust.content)}</p>
          </section>
        `).join('') : ''}
      </div>
    `;
  },

  // 2. MODERN TEMPLATE (2-Column Layout)
  renderModern(data) {
    const p = data.personal || {};
    const color = data.settings?.themeColor || '#003fb1';
    const font = data.settings?.fontFamily || 'Inter';

    return `
      <div class="a4-sheet font-['${font}'] text-gray-800 p-0 flex flex-col min-h-[297mm]">
        <!-- Top Banner -->
        <div class="p-8 text-white flex justify-between items-center" style="background-color: ${color}">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight">${this.escapeHtml(p.fullName || 'YOUR NAME')}</h1>
            <p class="text-base font-medium opacity-90 mt-1">${this.escapeHtml(p.jobTitle || 'Professional Title')}</p>
          </div>
        </div>

        <div class="flex flex-1">
          <!-- Left Column Sidebar -->
          <div class="w-1/3 bg-gray-50 p-6 border-r border-gray-200 space-y-6">
            <div>
              <h3 class="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Contact</h3>
              <div class="text-xs space-y-2 text-gray-700">
                ${p.email ? `<div><div class="font-bold text-gray-500">Email</div>${this.escapeHtml(p.email)}</div>` : ''}
                ${p.phone ? `<div><div class="font-bold text-gray-500">Phone</div>${this.escapeHtml(p.phone)}</div>` : ''}
                ${p.location ? `<div><div class="font-bold text-gray-500">Location</div>${this.escapeHtml(p.location)}</div>` : ''}
                ${p.linkedin ? `<div><div class="font-bold text-gray-500">LinkedIn</div>${this.escapeHtml(p.linkedin)}</div>` : ''}
                ${p.website ? `<div><div class="font-bold text-gray-500">Website</div>${this.escapeHtml(p.website)}</div>` : ''}
              </div>
            </div>

            ${data.skills && data.skills.length > 0 ? `
              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Skills</h3>
                <div class="flex flex-wrap gap-1.5">
                  ${data.skills.map(s => `
                    <span class="px-2 py-1 text-xs bg-white text-gray-800 border border-gray-300 rounded shadow-xs font-medium">
                      ${this.escapeHtml(s)}
                    </span>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${data.education && data.education.length > 0 ? `
              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Education</h3>
                <div class="space-y-3 text-xs">
                  ${data.education.map(edu => `
                    <div>
                      <div class="font-bold text-gray-900">${this.escapeHtml(edu.degree)}</div>
                      <div class="text-gray-600">${this.escapeHtml(edu.school)}</div>
                      <div class="text-gray-400 mt-0.5">${this.escapeHtml(edu.startDate)} - ${this.escapeHtml(edu.endDate)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Main Right Body -->
          <div class="w-2/3 p-8 space-y-6">
            ${data.summary ? `
              <section>
                <h2 class="text-sm font-bold uppercase tracking-widest pb-1 border-b-2 mb-3" style="color: ${color}; border-color: ${color}">
                  About Me
                </h2>
                <p class="text-sm text-gray-700 leading-relaxed">${this.escapeHtml(data.summary)}</p>
              </section>
            ` : ''}

            ${data.experience && data.experience.length > 0 ? `
              <section>
                <h2 class="text-sm font-bold uppercase tracking-widest pb-1 border-b-2 mb-4" style="color: ${color}; border-color: ${color}">
                  Experience
                </h2>
                <div class="space-y-5">
                  ${data.experience.map(exp => `
                    <div>
                      <div class="flex justify-between items-baseline mb-1">
                        <h3 class="text-sm font-bold text-gray-900">${this.escapeHtml(exp.jobTitle)}</h3>
                        <span class="text-xs font-semibold px-2 py-0.5 bg-gray-100 rounded text-gray-600">${this.escapeHtml(exp.startDate)} — ${this.escapeHtml(exp.endDate)}</span>
                      </div>
                      <div class="text-xs font-semibold text-gray-500 mb-2">${this.escapeHtml(exp.company)} ${exp.location ? `| ${this.escapeHtml(exp.location)}` : ''}</div>
                      <div class="text-gray-700">${this.renderBullets(exp.description)}</div>
                    </div>
                  `).join('')}
                </div>
              </section>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  },

  // 3. MINIMALIST TEMPLATE
  renderMinimalist(data) {
    const p = data.personal || {};
    const font = data.settings?.fontFamily || 'Inter';

    return `
      <div class="a4-sheet font-['${font}'] text-gray-900 space-y-6">
        <header class="text-center pb-6 border-b border-gray-200">
          <h1 class="text-3xl font-light uppercase tracking-widest text-gray-900">${this.escapeHtml(p.fullName || 'YOUR NAME')}</h1>
          <p class="text-sm font-medium text-gray-500 uppercase tracking-wider mt-1">${this.escapeHtml(p.jobTitle || 'Professional Title')}</p>
          <div class="flex justify-center gap-4 text-xs text-gray-500 mt-3 flex-wrap">
            ${p.email ? `<span>${this.escapeHtml(p.email)}</span>` : ''}
            ${p.phone ? `<span>• ${this.escapeHtml(p.phone)}</span>` : ''}
            ${p.location ? `<span>• ${this.escapeHtml(p.location)}</span>` : ''}
          </div>
        </header>

        ${data.summary ? `
          <section>
            <p class="text-sm leading-relaxed text-gray-600 text-center italic max-w-xl mx-auto">${this.escapeHtml(data.summary)}</p>
          </section>
        ` : ''}

        ${data.experience && data.experience.length > 0 ? `
          <section>
            <h2 class="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Experience</h2>
            <div class="space-y-5">
              ${data.experience.map(exp => `
                <div class="border-l-2 border-gray-200 pl-4">
                  <div class="flex justify-between items-baseline mb-1">
                    <h3 class="text-sm font-semibold text-gray-900">${this.escapeHtml(exp.jobTitle)}</h3>
                    <span class="text-xs text-gray-400">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</span>
                  </div>
                  <div class="text-xs text-gray-500 mb-2">${this.escapeHtml(exp.company)}</div>
                  <div class="text-gray-700">${this.renderBullets(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  // 16. BLACK & WHITE MODERN DIGITAL MARKETING TEMPLATE (From PDF Page 1)
  renderDigitalMarketingBW(data) {
    const p = data.personal || {};

    return `
      <div class="a4-sheet font-sans text-gray-900 p-0 flex min-h-[297mm]">
        <!-- Dark Left Sidebar -->
        <div class="w-1/3 bg-black text-white p-6 flex flex-col space-y-6">
          <!-- Top Rounded Arch Profile Avatar -->
          <div class="flex justify-center">
            <div class="w-28 h-36 rounded-t-full bg-neutral-800 border-2 border-white/40 flex items-center justify-center text-white text-3xl font-black shadow-inner overflow-hidden">
              ${p.photo ? `<img src="${this.escapeHtml(p.photo)}" class="w-full h-full object-cover" alt="Profile Photo" />` : (p.fullName || 'H').charAt(0)}
            </div>
          </div>

          <!-- Contact Section -->
          <div>
            <h3 class="text-xs font-bold uppercase tracking-widest text-white pb-1 border-b border-white/60 mb-2">CONTACT</h3>
            <div class="text-[11px] space-y-2 text-gray-300">
              ${p.phone ? `<div><div class="font-bold text-white uppercase text-[10px]">PHONE</div>${this.escapeHtml(p.phone)}</div>` : ''}
              ${p.email ? `<div><div class="font-bold text-white uppercase text-[10px]">EMAIL</div>${this.escapeHtml(p.email)}</div>` : ''}
              ${p.location ? `<div><div class="font-bold text-white uppercase text-[10px]">ADDRESS</div>${this.escapeHtml(p.location)}</div>` : ''}
            </div>
          </div>

          <!-- Skills Section -->
          ${data.skills && data.skills.length > 0 ? `
            <div>
              <h3 class="text-xs font-bold uppercase tracking-widest text-white pb-1 border-b border-white/60 mb-2">SKILLS</h3>
              <ul class="list-disc list-inside space-y-1 text-xs text-gray-300">
                ${data.skills.map(s => `<li>${this.escapeHtml(s)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>

        <!-- Right Body Section -->
        <div class="w-2/3 flex flex-col">
          <!-- Top Grey Banner Header -->
          <div class="bg-gray-200 p-8 text-black">
            <h1 class="text-3xl font-black uppercase tracking-tight leading-none text-gray-900">
              ${this.escapeHtml(p.fullName || 'HANNA MORALES')}
            </h1>
            <p class="text-sm font-bold uppercase tracking-widest text-gray-600 mt-2">
              ${this.escapeHtml(p.jobTitle || 'DIGITAL MARKETING')}
            </p>
          </div>

          <!-- Content Area -->
          <div class="p-8 space-y-6 flex-1">
            <!-- About Me -->
            ${data.summary ? `
              <section>
                <h2 class="text-xs font-black uppercase tracking-widest text-black pb-1 border-b-2 border-black mb-2">
                  ABOUT ME
                </h2>
                <p class="text-xs leading-relaxed text-gray-700">${this.escapeHtml(data.summary)}</p>
              </section>
            ` : ''}

            <!-- Work Experience with Timeline Node Connector -->
            ${data.experience && data.experience.length > 0 ? `
              <section>
                <h2 class="text-xs font-black uppercase tracking-widest text-black pb-1 border-b-2 border-black mb-4">
                  WORK EXPERIENCE
                </h2>
                <div class="relative border-l-2 border-black pl-5 ml-2 space-y-5">
                  ${data.experience.map(exp => `
                    <div class="relative">
                      <span class="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-black border-2 border-white"></span>
                      <h3 class="text-xs font-bold text-black uppercase">${this.escapeHtml(exp.jobTitle)} — ${this.escapeHtml(exp.company)}</h3>
                      <div class="text-[11px] font-semibold text-gray-600 mb-1">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</div>
                      <div class="text-xs text-gray-700">${this.renderBullets(exp.description)}</div>
                    </div>
                  `).join('')}
                </div>
              </section>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  },

  // 17. GRAPHIC CONTRAST TEMPLATE (PDF Page 2 & 16)
  renderGraphicContrast(data) {
    const p = data.personal || {};

    return `
      <div class="a4-sheet font-sans text-gray-800 p-0 flex flex-col min-h-[297mm]">
        <!-- Top Dual-Contrast Header Banner -->
        <div class="bg-amber-900 text-white p-6 flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-black uppercase tracking-widest">${this.escapeHtml(p.fullName || 'YOUR NAME')}</h1>
            <p class="text-xs uppercase tracking-widest text-amber-200 mt-1">${this.escapeHtml(p.jobTitle || 'Graphic Designer')}</p>
          </div>
        </div>

        <div class="flex flex-1">
          <div class="w-1/3 bg-amber-900/10 p-6 space-y-5 border-r border-amber-900/20">
            <div>
              <h3 class="text-xs font-bold uppercase tracking-widest text-amber-900 mb-2">CONTACT</h3>
              <div class="text-xs space-y-1">
                ${p.email ? `<div>${this.escapeHtml(p.email)}</div>` : ''}
                ${p.phone ? `<div>${this.escapeHtml(p.phone)}</div>` : ''}
                ${p.location ? `<div>${this.escapeHtml(p.location)}</div>` : ''}
              </div>
            </div>
            ${data.skills && data.skills.length > 0 ? `
              <div>
                <h3 class="text-xs font-bold uppercase tracking-widest text-amber-900 mb-2">SKILLS</h3>
                <ul class="list-disc list-inside text-xs space-y-1 text-gray-700">
                  ${data.skills.map(s => `<li>${this.escapeHtml(s)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
          <div class="w-2/3 p-6 space-y-5">
            ${data.summary ? `
              <div>
                <h2 class="text-xs font-bold uppercase tracking-widest text-amber-900 border-b pb-1 mb-2">ABOUT ME</h2>
                <p class="text-xs leading-relaxed text-gray-700">${this.escapeHtml(data.summary)}</p>
              </div>
            ` : ''}
            ${data.experience && data.experience.length > 0 ? `
              <div>
                <h2 class="text-xs font-bold uppercase tracking-widest text-amber-900 border-b pb-1 mb-3">EXPERIENCE</h2>
                <div class="space-y-4">
                  ${data.experience.map(exp => `
                    <div>
                      <div class="flex justify-between font-bold text-xs">
                        <span>${this.escapeHtml(exp.jobTitle)}</span>
                        <span class="text-amber-900">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</span>
                      </div>
                      <div class="text-xs text-gray-500 italic mb-1">${this.escapeHtml(exp.company)}</div>
                      <div class="text-xs text-gray-700">${this.renderBullets(exp.description)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  },

  // 18. MINIMAL ARCH TEMPLATE (PDF Page 5 & 10)
  renderMinimalArch(data) {
    const p = data.personal || {};

    return `
      <div class="a4-sheet font-sans text-gray-900 space-y-6">
        <header class="flex justify-between items-center border-b pb-6">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full border-2 border-gray-900 flex items-center justify-center font-bold text-xl bg-gray-100 overflow-hidden">
              ${p.photo ? `<img src="${this.escapeHtml(p.photo)}" class="w-full h-full object-cover" alt="Profile" />` : (p.fullName || 'M').charAt(0)}
            </div>
            <div>
              <h1 class="text-3xl font-black uppercase text-gray-900">${this.escapeHtml(p.fullName || 'YOUR NAME')}</h1>
              <p class="text-xs font-bold text-gray-500 uppercase tracking-widest mt-0.5">${this.escapeHtml(p.jobTitle || 'Executive')}</p>
            </div>
          </div>
          <div class="text-right text-xs text-gray-600">
            ${p.email ? `<div>${this.escapeHtml(p.email)}</div>` : ''}
            ${p.phone ? `<div>${this.escapeHtml(p.phone)}</div>` : ''}
          </div>
        </header>

        ${data.summary ? `
          <div class="p-4 bg-gray-50 border-l-2 border-gray-900">
            <p class="text-xs leading-relaxed text-gray-700">${this.escapeHtml(data.summary)}</p>
          </div>
        ` : ''}

        ${data.experience && data.experience.length > 0 ? `
          <section>
            <h2 class="text-xs font-bold uppercase tracking-widest text-gray-900 border-b pb-1 mb-3">WORK EXPERIENCE</h2>
            <div class="space-y-4">
              ${data.experience.map(exp => `
                <div>
                  <div class="flex justify-between font-bold text-xs text-gray-900">
                    <span>${this.escapeHtml(exp.jobTitle)} — ${this.escapeHtml(exp.company)}</span>
                    <span class="text-gray-500 font-normal">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</span>
                  </div>
                  <div class="text-xs text-gray-700 mt-1">${this.renderBullets(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  // 19. TIMELINE DOTS TEMPLATE (PDF Page 9 & 13)
  renderTimelineDots(data) {
    const p = data.personal || {};

    return `
      <div class="a4-sheet font-sans text-gray-800 space-y-6">
        <header class="p-6 bg-slate-900 text-white rounded-xl flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-black">${this.escapeHtml(p.fullName || 'YOUR NAME')}</h1>
            <p class="text-xs font-medium text-emerald-400 mt-1 uppercase tracking-wider">${this.escapeHtml(p.jobTitle || 'Specialist')}</p>
          </div>
          <div class="text-right text-xs text-gray-300">
            ${p.email ? `<div>${this.escapeHtml(p.email)}</div>` : ''}
            ${p.phone ? `<div>${this.escapeHtml(p.phone)}</div>` : ''}
          </div>
        </header>

        ${data.experience && data.experience.length > 0 ? `
          <section>
            <h2 class="text-xs font-bold uppercase tracking-widest text-slate-900 border-b pb-1 mb-4">CAREER TIMELINE</h2>
            <div class="relative border-l-2 border-emerald-500 pl-4 ml-2 space-y-5">
              ${data.experience.map(exp => `
                <div class="relative">
                  <span class="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white"></span>
                  <div class="flex justify-between font-bold text-xs text-slate-900">
                    <span>${this.escapeHtml(exp.jobTitle)}</span>
                    <span class="text-emerald-600 font-mono">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</span>
                  </div>
                  <div class="text-xs font-semibold text-slate-500 mb-1">${this.escapeHtml(exp.company)}</div>
                  <div class="text-xs text-slate-700">${this.renderBullets(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  // 20. CLEAN EDITORIAL TEMPLATE (PDF Page 19 & 20)
  renderCleanEditorial(data) {
    const p = data.personal || {};

    return `
      <div class="a4-sheet font-serif text-gray-900 space-y-6">
        <header class="text-center pb-4 border-b border-gray-300">
          <h1 class="text-4xl font-normal uppercase tracking-widest">${this.escapeHtml(p.fullName || 'YOUR NAME')}</h1>
          <p class="text-xs uppercase tracking-widest text-gray-500 font-sans mt-2">${this.escapeHtml(p.jobTitle || 'Manager')}</p>
          <div class="flex justify-center gap-4 text-xs font-sans text-gray-600 mt-3">
            ${p.email ? `<span>${this.escapeHtml(p.email)}</span>` : ''}
            ${p.phone ? `<span>| ${this.escapeHtml(p.phone)}</span>` : ''}
            ${p.location ? `<span>| ${this.escapeHtml(p.location)}</span>` : ''}
          </div>
        </header>

        ${data.summary ? `
          <section>
            <h2 class="text-xs font-sans font-bold uppercase tracking-widest text-gray-400 mb-2">SUMMARY</h2>
            <p class="text-sm italic text-gray-700 leading-relaxed">${this.escapeHtml(data.summary)}</p>
          </section>
        ` : ''}

        ${data.experience && data.experience.length > 0 ? `
          <section>
            <h2 class="text-xs font-sans font-bold uppercase tracking-widest text-gray-400 mb-4">EXPERIENCE</h2>
            <div class="space-y-5">
              ${data.experience.map(exp => `
                <div>
                  <div class="flex justify-between font-bold text-sm">
                    <span>${this.escapeHtml(exp.jobTitle)}</span>
                    <span class="font-sans text-xs font-normal text-gray-500">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</span>
                  </div>
                  <div class="text-xs italic text-gray-600 mb-1">${this.escapeHtml(exp.company)}</div>
                  <div class="text-xs text-gray-800 leading-relaxed">${this.renderBullets(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  // RESUME 2 PDF SPECIAL TEMPLATES

  // Emaa Warner Gold Circle Photo Header (Resume2 Page 2)
  renderResume2_P2_EmaaWarner(data) {
    const p = data.personal || {};

    return `
      <div class="a4-sheet font-sans text-gray-800 space-y-6 p-8">
        <header class="flex items-center gap-6 pb-6 border-b border-gray-300">
          <div class="w-24 h-24 rounded-full border-4 border-amber-600/30 overflow-hidden shrink-0 shadow-md">
            ${p.photo ? `<img src="${this.escapeHtml(p.photo)}" class="w-full h-full object-cover" alt="Profile" />` : `<div class="w-full h-full bg-neutral-800 text-white flex items-center justify-center font-black text-2xl">${(p.fullName || 'E').charAt(0)}</div>`}
          </div>
          <div>
            <h1 class="text-4xl font-light uppercase tracking-widest text-amber-700 font-serif">
              ${this.escapeHtml(p.fullName || 'EMAA WARNER')}
            </h1>
            <p class="text-sm uppercase tracking-widest text-gray-500 mt-1 font-semibold">
              ${this.escapeHtml(p.jobTitle || 'ACCOUNTING EXECUTIVE')}
            </p>
          </div>
        </header>

        <div class="grid grid-cols-12 gap-6">
          <div class="col-span-4 border-r border-gray-200 pr-4 space-y-5 text-xs">
            <div>
              <h3 class="font-bold uppercase tracking-wider text-gray-900 border-b pb-1 mb-2">Contact</h3>
              <div class="space-y-1.5 text-gray-600">
                ${p.phone ? `<div>${this.escapeHtml(p.phone)}</div>` : ''}
                ${p.email ? `<div>${this.escapeHtml(p.email)}</div>` : ''}
                ${p.location ? `<div>${this.escapeHtml(p.location)}</div>` : ''}
              </div>
            </div>

            ${data.skills && data.skills.length > 0 ? `
              <div>
                <h3 class="font-bold uppercase tracking-wider text-gray-900 border-b pb-1 mb-2">Skills</h3>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                  ${data.skills.map(s => `<li>${this.escapeHtml(s)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>

          <div class="col-span-8 space-y-5 text-xs">
            ${data.summary ? `
              <div>
                <h2 class="font-bold uppercase tracking-widest text-gray-900 border-b pb-1 mb-2">Summary</h2>
                <p class="leading-relaxed text-gray-700">${this.escapeHtml(data.summary)}</p>
              </div>
            ` : ''}

            ${data.experience && data.experience.length > 0 ? `
              <div>
                <h2 class="font-bold uppercase tracking-widest text-gray-900 border-b pb-1 mb-3">Work Experience</h2>
                <div class="space-y-4">
                  ${data.experience.map(exp => `
                    <div>
                      <div class="flex justify-between font-bold text-gray-900">
                        <span>${this.escapeHtml(exp.jobTitle)}</span>
                        <span class="text-gray-500 font-normal">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</span>
                      </div>
                      <div class="text-gray-500 italic mb-1">${this.escapeHtml(exp.company)}</div>
                      <div class="text-gray-700">${this.renderBullets(exp.description)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  },

  // Sarah Whitfield Registered Nurse (Resume2 Page 28)
  renderResume2_P28_SarahWhitfield(data) {
    const p = data.personal || {};

    return `
      <div class="a4-sheet font-sans text-gray-800 space-y-5 p-8 bg-slate-50/50">
        <header class="flex justify-between items-center pb-4 border-b-2 border-sky-600">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2 py-0.5 bg-sky-100 text-sky-800 text-[10px] font-bold rounded">Healthcare</span>
            </div>
            <h1 class="text-3xl font-black uppercase text-sky-950">${this.escapeHtml(p.fullName || 'SARAH WHITFIELD')}</h1>
            <p class="text-xs font-bold uppercase tracking-widest text-sky-700 mt-1">${this.escapeHtml(p.jobTitle || 'Registered Nurse')}</p>
          </div>
          <div class="text-right text-xs text-gray-600 space-y-1">
            ${p.email ? `<div>${this.escapeHtml(p.email)}</div>` : ''}
            ${p.phone ? `<div>${this.escapeHtml(p.phone)}</div>` : ''}
            ${p.location ? `<div>${this.escapeHtml(p.location)}</div>` : ''}
          </div>
        </header>

        ${data.summary ? `
          <div class="p-4 bg-sky-700 text-white rounded-xl shadow-sm">
            <h2 class="text-[10px] font-bold uppercase tracking-widest text-sky-200 mb-1">Professional Summary</h2>
            <p class="text-xs leading-relaxed opacity-95">${this.escapeHtml(data.summary)}</p>
          </div>
        ` : ''}

        <div class="grid grid-cols-12 gap-5 text-xs">
          <div class="col-span-7 space-y-4">
            <h2 class="p-2 bg-sky-100 text-sky-900 font-bold uppercase tracking-wider rounded-lg">Clinical Experience</h2>
            ${data.experience && data.experience.length > 0 ? data.experience.map(exp => `
              <div class="p-3 bg-white border border-sky-100 rounded-lg shadow-xs">
                <div class="flex justify-between font-bold text-sky-950">
                  <span>${this.escapeHtml(exp.jobTitle)}</span>
                  <span class="text-sky-600">${this.escapeHtml(exp.startDate)} - ${this.escapeHtml(exp.endDate)}</span>
                </div>
                <div class="text-gray-500 font-semibold mb-1">${this.escapeHtml(exp.company)}</div>
                <div class="text-gray-700">${this.renderBullets(exp.description)}</div>
              </div>
            `).join('') : ''}
          </div>

          <div class="col-span-5 space-y-4">
            <h2 class="p-2 bg-sky-100 text-sky-900 font-bold uppercase tracking-wider rounded-lg">Skills & Education</h2>
            ${data.skills && data.skills.length > 0 ? `
              <div class="p-3 bg-white border border-sky-100 rounded-lg shadow-xs">
                <div class="font-bold text-sky-950 mb-2">Technical Skills</div>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                  ${data.skills.map(s => `<li>${this.escapeHtml(s)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  },

  // Main Render Function mapping Resume 1 & Resume 2 PDF templates
  render(data) {
    const templateId = data.settings?.templateId || 'professional';
    
    // Resume 2 PDF templates router
    if (templateId.startsWith('resume2_p')) {
      const pageNum = parseInt(templateId.replace('resume2_p', ''), 10);
      switch (pageNum) {
        case 2: return this.renderResume2_P2_EmaaWarner(data);
        case 28: return this.renderResume2_P28_SarahWhitfield(data);
        case 12: return this.renderTech(data);
        case 23: return this.renderTech(data);
        case 24: return this.renderStartup(data);
        case 29: return this.renderTimelineDots(data);
        case 41: return this.renderMinimalGrid(data);
        default: return this.renderDigitalMarketingBW(data);
      }
    }

    // PDF page template router (pdf_template_1 to pdf_template_50)
    if (templateId.startsWith('pdf_template_')) {
      const pageNum = parseInt(templateId.replace('pdf_template_', ''), 10);
      switch (pageNum) {
        case 1: return this.renderDigitalMarketingBW(data);
        case 2: return this.renderGraphicContrast(data);
        case 3: return this.renderModernSplit(data);
        case 4: return this.renderMinimalist(data);
        case 5: return this.renderMinimalArch(data);
        case 6: return this.renderBoldHeader(data);
        case 7: return this.renderInfographic(data);
        case 8: return this.renderCompact(data);
        case 9: return this.renderTimelineDots(data);
        case 10: return this.renderMinimalArch(data);
        case 11: return this.renderStartup(data);
        case 12: return this.renderCreative(data);
        case 13: return this.renderCreative(data);
        case 14: return this.renderElegant(data);
        case 15: return this.renderInfographic(data);
        case 16: return this.renderGraphicContrast(data);
        case 17: return this.renderTech(data);
        case 18: return this.renderCorporateSlate(data);
        case 19: return this.renderCleanEditorial(data);
        case 20: return this.renderExecutive(data);
        default: return this.renderDigitalMarketingBW(data);
      }
    }

    switch (templateId) {
      case 'modern':
        return this.renderModern(data);
      case 'minimalist':
        return this.renderMinimalist(data);
      case 'creative':
        return this.renderCreative(data);
      case 'executive':
        return this.renderExecutive(data);
      case 'academic':
        return this.renderAcademic(data);
      case 'tech':
        return this.renderTech(data);
      case 'elegant':
        return this.renderElegant(data);
      case 'compact':
        return this.renderCompact(data);
      case 'infographic':
        return this.renderInfographic(data);
      case 'bold_header':
        return this.renderBoldHeader(data);
      case 'modern_split':
        return this.renderModernSplit(data);
      case 'startup':
        return this.renderStartup(data);
      case 'corporate_slate':
        return this.renderCorporateSlate(data);
      case 'minimal_grid':
        return this.renderMinimalGrid(data);
      case 'digital_marketing_bw':
        return this.renderDigitalMarketingBW(data);
      case 'graphic_contrast':
        return this.renderGraphicContrast(data);
      case 'minimal_arch':
        return this.renderMinimalArch(data);
      case 'timeline_dots':
        return this.renderTimelineDots(data);
      case 'clean_editorial':
        return this.renderCleanEditorial(data);
      case 'professional':
      default:
        return this.renderProfessional(data);
    }
  }
};

window.ResumeTemplates = ResumeTemplates;
