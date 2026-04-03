/* ============================================
   preview.js — Render Professional Resume
   ============================================ */

function renderResume(data) {
  if (!data) return;

  // ---- Name & Title ----
  document.getElementById('rName').textContent = data.fullName || 'Your Name';
  document.getElementById('rTitle').textContent = data.jobTitle || '';

  // ---- Contact (right side) ----
  const contactEl = document.getElementById('rContact');
  const contactItems = [
    data.email ? { icon: emailIcon(), text: data.email } : null,
    data.phone ? { icon: phoneIcon(), text: data.phone } : null,
    data.location ? { icon: locationIcon(), text: data.location } : null,
  ].filter(Boolean);
  contactEl.innerHTML = contactItems.map(c => `
    <div class="rh-contact-item">
      ${c.icon} ${c.text}
    </div>
  `).join('');

  // ---- Links (left side) ----
  const linksEl = document.getElementById('rLinks');
  const links = [
    data.linkedin ? { icon: linkedinIcon(), text: 'LinkedIn', url: data.linkedin } : null,
    data.github ? { icon: githubIcon(), text: 'GitHub', url: data.github } : null,
    data.portfolio ? { icon: webIcon(), text: 'Portfolio', url: data.portfolio } : null,
  ].filter(Boolean);
  linksEl.innerHTML = links.map(l => `
    <div class="rh-link">
      ${l.icon} <span>${l.text}</span>
    </div>
  `).join('');

  // ---- Summary ----
  const summarySection = document.getElementById('rSummarySection');
  const summaryEl = document.getElementById('rSummary');
  if (data.summary) {
    summaryEl.textContent = data.summary;
  } else {
    summarySection.style.display = 'none';
  }

  // ---- Education ----
  const eduSection = document.getElementById('rEducationSection');
  const eduEl = document.getElementById('rEducation');
  if (data.education && data.education.length > 0) {
    eduEl.innerHTML = data.education.map(e => `
      <div class="r-edu-entry">
        <div class="r-edu-left">
          <h4>${e.degree || ''}</h4>
          <div class="r-institution">${e.institution || ''}</div>
          ${e.grade ? `<div class="r-edu-details">CGPA / Score: ${e.grade}</div>` : ''}
        </div>
        <div class="r-edu-right">
          ${e.year ? `<span class="r-date-badge">${e.year}</span>` : ''}
        </div>
      </div>
    `).join('');
  } else {
    eduSection.style.display = 'none';
  }

  // ---- Skills ----
  const skillsSection = document.getElementById('rSkillsSection');
  const skillsEl = document.getElementById('rSkills');
  const skillRows = [];
  if (data.skills?.tech?.length) skillRows.push({ label: 'Technical', items: data.skills.tech });
  if (data.skills?.tools?.length) skillRows.push({ label: 'Tools & Frameworks', items: data.skills.tools });
  if (data.skills?.soft?.length) skillRows.push({ label: 'Soft Skills', items: data.skills.soft });
  if (skillRows.length > 0) {
    skillsEl.innerHTML = skillRows.map(row => `
      <div class="r-skill-row">
        <span class="r-skill-label">${row.label}</span>
        <div class="r-skill-tags">
          ${row.items.map(s => `<span class="r-skill-tag">${s}</span>`).join('')}
        </div>
      </div>
    `).join('');
  } else {
    skillsSection.style.display = 'none';
  }

  // ---- Experience ----
  const expSection = document.getElementById('rExpSection');
  const expEl = document.getElementById('rExperience');
  if (data.experience && data.experience.length > 0) {
    expEl.innerHTML = data.experience.map(e => `
      <div class="r-exp-entry">
        <div class="r-entry-header">
          <h4>${e.role || ''}</h4>
          ${e.duration ? `<span class="r-date-badge">${e.duration}</span>` : ''}
        </div>
        ${e.company ? `<div class="r-company">${e.company}</div>` : ''}
        ${e.description ? `<div class="r-description">${e.description}</div>` : ''}
      </div>
    `).join('');
  } else {
    expSection.style.display = 'none';
  }

  // ---- Projects ----
  const projSection = document.getElementById('rProjectsSection');
  const projEl = document.getElementById('rProjects');
  if (data.projects && data.projects.length > 0) {
    projEl.innerHTML = data.projects.map(p => `
      <div class="r-project-entry">
        <div class="r-entry-header">
          <h4>${p.name || ''}</h4>
        </div>
        ${p.tech ? `
          <div class="r-tech-used">
            ${p.tech.split(',').map(t => `<span class="r-tech-tag">${t.trim()}</span>`).join('')}
          </div>
        ` : ''}
        ${p.description ? `<div class="r-description" style="margin-top:8px;">${p.description}</div>` : ''}
        ${(p.github || p.demo) ? `
          <div class="r-project-links">
            ${p.github ? `<a href="${p.github}" class="r-proj-link">🔗 GitHub</a>` : ''}
            ${p.demo ? `<a href="${p.demo}" class="r-proj-link">🌐 Live Demo</a>` : ''}
          </div>
        ` : ''}
      </div>
    `).join('');
  } else {
    projSection.style.display = 'none';
  }

  // ---- Certs ----
  const certsSection = document.getElementById('rCertsSection');
  const certsEl = document.getElementById('rCerts');
  if (data.certs && data.certs.length > 0) {
    certsEl.innerHTML = data.certs.map(c => `
      <div class="r-cert-entry">
        <div>
          <div class="r-cert-name">${c.name || ''}</div>
          ${c.issuer ? `<div class="r-cert-issuer">${c.issuer}</div>` : ''}
        </div>
        ${c.date ? `<span class="r-cert-date">${c.date}</span>` : ''}
      </div>
    `).join('');
  } else {
    certsSection.style.display = 'none';
  }

  // ---- Extra-curricular ----
  const extraSection = document.getElementById('rExtraSection');
  const extraEl = document.getElementById('rExtra');
  if (data.extraCurricular) {
    extraEl.textContent = data.extraCurricular;
  } else {
    extraSection.style.display = 'none';
  }

  // ---- Languages ----
  const langSection = document.getElementById('rLangSection');
  const langEl = document.getElementById('rLangs');
  if (data.skills?.lang?.length) {
    langEl.innerHTML = data.skills.lang.map(l => `<span class="r-lang-tag">${l}</span>`).join('');
  } else {
    langSection.style.display = 'none';
  }
}

// ---- SVG Icons (white, for header) ----
function emailIcon() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,12 2,6"/></svg>`;
}
function phoneIcon() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.83a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
}
function locationIcon() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
}
function linkedinIcon() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`;
}
function githubIcon() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
}
function webIcon() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
}

// Called by page-init.js once session is confirmed
window.initPage = async function (user) {
  const { data } = await window._supabase
    .from('resumes')
    .select('resume_data')
    .eq('user_id', user.id)
    .maybeSingle();

  const resumeData = data?.resume_data || {};
  window._resumeData = resumeData;
  renderResume(resumeData);
};
