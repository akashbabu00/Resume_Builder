/* ============================================
   builder.js — Resume Form Logic
   ============================================ */

const STEPS = [
  { label: 'Personal', icon: '👤' },
  { label: 'Education', icon: '🎓' },
  { label: 'Skills', icon: '⚡' },
  { label: 'Experience', icon: '💼' },
  { label: 'Projects', icon: '🚀' },
  { label: 'Achievements', icon: '🏆' },
];

let currentStep = 1;
let skills = { tech: [], tools: [], soft: [], lang: [] };
let educations = [];
let experiences = [];
let projects = [];
let certs = [];

// ---- Render step progress ----
function renderSteps() {
  const el = document.getElementById('stepProgress');
  if (!el) return;
  el.innerHTML = STEPS.map((s, i) => {
    const num = i + 1;
    const cls = num < currentStep ? 'done' : num === currentStep ? 'active' : '';
    return `
      <div class="step ${cls}">
        <div class="step-dot">${num < currentStep ? '✓' : num}</div>
        <span class="step-label">${s.label}</span>
      </div>
    `;
  }).join('');
}

function nextStep() {
  if (currentStep < STEPS.length) {
    document.getElementById(`step-${currentStep}`)?.classList.remove('active');
    currentStep++;
    document.getElementById(`step-${currentStep}`)?.classList.add('active');
    renderSteps();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function prevStep() {
  if (currentStep > 1) {
    document.getElementById(`step-${currentStep}`)?.classList.remove('active');
    currentStep--;
    document.getElementById(`step-${currentStep}`)?.classList.add('active');
    renderSteps();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ---- Skills ----
function addSkill(e, category) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const input = e.target;
  const val = input.value.trim();
  if (!val) return;
  if (!skills[category].includes(val)) {
    skills[category].push(val);
    renderSkillTags(category);
  }
  input.value = '';
}

function removeSkill(category, idx) {
  skills[category].splice(idx, 1);
  renderSkillTags(category);
}

const TAG_CONTAINERS = { tech: 'techSkillTags', tools: 'toolSkillTags', soft: 'softSkillTags', lang: 'langTags' };
function renderSkillTags(cat) {
  const el = document.getElementById(TAG_CONTAINERS[cat]);
  if (!el) return;
  el.innerHTML = skills[cat].map((s, i) => `
    <div class="tag">
      ${s}
      <button onclick="removeSkill('${cat}', ${i})">×</button>
    </div>
  `).join('');
}

// ---- Education ----
function addEducation(data = {}) {
  const id = Date.now();
  educations.push({ id, degree: '', institution: '', year: '', grade: '' });
  renderEducations();
}

function removeEducation(id) {
  educations = educations.filter(e => e.id !== id);
  renderEducations();
}

function renderEducations() {
  const el = document.getElementById('educationEntries');
  if (!el) return;
  el.innerHTML = educations.map((edu, i) => `
    <div class="entry-card">
      <div class="entry-header">
        <span style="font-size:0.85rem;color:var(--text-muted);">Entry ${i+1}</span>
        <button class="remove-btn" onclick="removeEducation(${edu.id})">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
        </button>
      </div>
      <div class="input-row">
        <div class="input-group">
          <label>Degree / Course *</label>
          <div class="input-wrap"><input type="text" value="${edu.degree}" placeholder="B.Tech Computer Science" oninput="educations[${i}].degree=this.value" /></div>
        </div>
        <div class="input-group">
          <label>Institution *</label>
          <div class="input-wrap"><input type="text" value="${edu.institution}" placeholder="JNTUH, Hyderabad" oninput="educations[${i}].institution=this.value" /></div>
        </div>
      </div>
      <div class="input-row">
        <div class="input-group">
          <label>Year (e.g. 2021–2025)</label>
          <div class="input-wrap"><input type="text" value="${edu.year}" placeholder="2021 – 2025" oninput="educations[${i}].year=this.value" /></div>
        </div>
        <div class="input-group">
          <label>CGPA / Percentage</label>
          <div class="input-wrap"><input type="text" value="${edu.grade}" placeholder="8.5 / 10 or 82%" oninput="educations[${i}].grade=this.value" /></div>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- Experience ----
function addExperience(data = {}) {
  experiences.push({ id: Date.now(), role: '', company: '', duration: '', description: '' });
  renderExperiences();
}

function removeExperience(id) {
  experiences = experiences.filter(e => e.id !== id);
  renderExperiences();
}

function renderExperiences() {
  const el = document.getElementById('experienceEntries');
  if (!el) return;
  el.innerHTML = experiences.length === 0 ?
    `<p class="text-muted mt-1" style="margin-bottom:16px;">No entries yet. Add your first experience below.</p>` :
    experiences.map((exp, i) => `
      <div class="entry-card">
        <div class="entry-header">
          <span style="font-size:0.85rem;color:var(--text-muted);">${exp.role || `Experience ${i+1}`}</span>
          <button class="remove-btn" onclick="removeExperience(${exp.id})">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
        <div class="input-row">
          <div class="input-group">
            <label>Job Title / Role *</label>
            <div class="input-wrap"><input type="text" value="${exp.role}" placeholder="Frontend Intern" oninput="experiences[${i}].role=this.value;renderExperiences()" /></div>
          </div>
          <div class="input-group">
            <label>Company / Organization *</label>
            <div class="input-wrap"><input type="text" value="${exp.company}" placeholder="TCS, Infosys, Startup XYZ…" oninput="experiences[${i}].company=this.value" /></div>
          </div>
        </div>
        <div class="input-group">
          <label>Duration</label>
          <div class="input-wrap"><input type="text" value="${exp.duration}" placeholder="Jun 2024 – Aug 2024 · 3 months" oninput="experiences[${i}].duration=this.value" /></div>
        </div>
        <div class="input-group">
          <label>What did you do? (Use bullet points for best results)</label>
          <div class="input-wrap"><textarea placeholder="• Built REST APIs using Node.js reducing response time by 30%&#10;• Developed responsive UI components in React&#10;• Collaborated with 5-member agile team" oninput="experiences[${i}].description=this.value">${exp.description}</textarea></div>
        </div>
      </div>
    `).join('');
}

// ---- Projects ----
function addProject() {
  projects.push({ id: Date.now(), name: '', tech: '', description: '', github: '', demo: '' });
  renderProjects();
}

function removeProject(id) {
  projects = projects.filter(p => p.id !== id);
  renderProjects();
}

function renderProjects() {
  const el = document.getElementById('projectEntries');
  if (!el) return;
  el.innerHTML = projects.length === 0 ?
    `<p class="text-muted mt-1" style="margin-bottom:16px;">Projects are your best friend as a student. Add at least 2–3!</p>` :
    projects.map((p, i) => `
      <div class="entry-card">
        <div class="entry-header">
          <span style="font-size:0.85rem;color:var(--text-muted);">${p.name || `Project ${i+1}`}</span>
          <button class="remove-btn" onclick="removeProject(${p.id})">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
        <div class="input-row">
          <div class="input-group">
            <label>Project Name *</label>
            <div class="input-wrap"><input type="text" value="${p.name}" placeholder="StudyBuddy AI" oninput="projects[${i}].name=this.value;renderProjects()" /></div>
          </div>
          <div class="input-group">
            <label>Tech Stack Used</label>
            <div class="input-wrap"><input type="text" value="${p.tech}" placeholder="React, Node.js, MongoDB" oninput="projects[${i}].tech=this.value" /></div>
          </div>
        </div>
        <div class="input-group">
          <label>Description (what it does, your role, impact)</label>
          <div class="input-wrap"><textarea placeholder="• Built a full-stack web app that uses AI to generate study plans&#10;• Implemented user auth with JWT, served 200+ users in 2 weeks&#10;• Deployed on Vercel with CI/CD pipeline" oninput="projects[${i}].description=this.value">${p.description}</textarea></div>
        </div>
        <div class="input-row">
          <div class="input-group">
            <label>GitHub Link</label>
            <div class="input-wrap"><input type="url" value="${p.github}" placeholder="github.com/you/project" oninput="projects[${i}].github=this.value" /></div>
          </div>
          <div class="input-group">
            <label>Live Demo Link</label>
            <div class="input-wrap"><input type="url" value="${p.demo}" placeholder="yourproject.vercel.app" oninput="projects[${i}].demo=this.value" /></div>
          </div>
        </div>
      </div>
    `).join('');
}

// ---- Certifications ----
function addCert() {
  certs.push({ id: Date.now(), name: '', issuer: '', date: '' });
  renderCerts();
}

function removeCert(id) {
  certs = certs.filter(c => c.id !== id);
  renderCerts();
}

function renderCerts() {
  const el = document.getElementById('certEntries');
  if (!el) return;
  el.innerHTML = certs.map((c, i) => `
    <div class="entry-card">
      <div class="entry-header">
        <span style="font-size:0.85rem;color:var(--text-muted);">${c.name || `Certification ${i+1}`}</span>
        <button class="remove-btn" onclick="removeCert(${c.id})">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
        </button>
      </div>
      <div class="input-row">
        <div class="input-group">
          <label>Certificate / Award Name *</label>
          <div class="input-wrap"><input type="text" value="${c.name}" placeholder="AWS Cloud Practitioner" oninput="certs[${i}].name=this.value;renderCerts()" /></div>
        </div>
        <div class="input-group">
          <label>Issued By</label>
          <div class="input-wrap"><input type="text" value="${c.issuer}" placeholder="Amazon Web Services" oninput="certs[${i}].issuer=this.value" /></div>
        </div>
      </div>
      <div class="input-group">
        <label>Date</label>
        <div class="input-wrap" style="max-width:200px;"><input type="text" value="${c.date}" placeholder="March 2024" oninput="certs[${i}].date=this.value" /></div>
      </div>
    </div>
  `).join('');
}

// ---- Summary char count ----
const summaryEl = document.getElementById('summary');
if (summaryEl) {
  summaryEl.addEventListener('input', function () {
    const cnt = document.getElementById('summaryCount');
    if (cnt) cnt.textContent = `${this.value.length} / 300 characters recommended`;
    cnt.style.color = this.value.length > 300 ? 'var(--warning)' : 'var(--text-muted)';
  });
}

// ---- Collect form data ----
function collectData() {
  return {
    fullName: document.getElementById('fullName')?.value.trim() || '',
    jobTitle: document.getElementById('jobTitle')?.value.trim() || '',
    email: document.getElementById('email')?.value.trim() || '',
    phone: document.getElementById('phone')?.value.trim() || '',
    location: document.getElementById('location')?.value.trim() || '',
    linkedin: document.getElementById('linkedin')?.value.trim() || '',
    github: document.getElementById('github')?.value.trim() || '',
    portfolio: document.getElementById('portfolio')?.value.trim() || '',
    summary: document.getElementById('summary')?.value.trim() || '',
    education: educations,
    skills,
    experience: experiences,
    projects,
    certs,
    extraCurricular: document.getElementById('extraCurricular')?.value.trim() || '',
    updatedAt: new Date().toISOString()
  };
}

// ---- Load saved data ----
function loadFormData(data) {
  if (!data) return;
  const fields = ['fullName','jobTitle','email','phone','location','linkedin','github','portfolio','summary','extraCurricular'];
  fields.forEach(f => {
    const el = document.getElementById(f);
    if (el && data[f]) el.value = data[f];
  });

  if (data.education) { educations = data.education; renderEducations(); }
  else { addEducation(); }

  if (data.skills) {
    skills = { tech: data.skills.tech || [], tools: data.skills.tools || [], soft: data.skills.soft || [], lang: data.skills.lang || [] };
    ['tech','tools','soft','lang'].forEach(k => renderSkillTags(k));
  }

  if (data.experience) { experiences = data.experience; renderExperiences(); }
  if (data.projects) { projects = data.projects; renderProjects(); }
  if (data.certs) { certs = data.certs; renderCerts(); }

  // Init if empty
  if (!educations.length) addEducation();
}

// ---- Save to Supabase ----
async function saveDraft() {
  if (!window._currentUser) return;
  const btn = document.querySelector('.nav-actions .secondary-btn');
  if (btn) { btn.innerHTML = '<span class="spinner"></span>'; btn.disabled = true; }

  try {
    const { error } = await window._supabase.from('resumes').upsert({
      user_id: window._currentUser.id,
      resume_data: collectData(),
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });
    if (error) throw error;
    showToast('Draft saved ✓', 'success');
  } catch (err) {
    showToast('Failed to save: ' + err.message, 'error');
  }
  if (btn) { btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Save Draft`; btn.disabled = false; }
}

async function saveAndPreview() {
  if (!window._currentUser) return;
  try {
    const { error } = await window._supabase.from('resumes').upsert({
      user_id: window._currentUser.id,
      resume_data: collectData(),
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });
    if (error) throw error;
    window.location.href = 'preview.html';
  } catch (err) {
    showToast('Error saving: ' + err.message, 'error');
  }
}

// ---- Auto-save every 30s ----
setInterval(() => {
  if (window._currentUser) saveDraft();
}, 30000);

function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ---- Init ----
renderSteps();
// Add first education entry if none loaded yet
setTimeout(() => { if (!educations.length) addEducation(); }, 1000);

// Called by page-init.js once session is confirmed
window.initPage = async function (user) {
  const emailEl = document.getElementById('email');
  const nameEl  = document.getElementById('fullName');
  if (emailEl) emailEl.value = user.email || '';
  if (nameEl && user.user_metadata?.full_name) nameEl.value = user.user_metadata.full_name;

  const { data } = await window._supabase
    .from('resumes')
    .select('resume_data')
    .eq('user_id', user.id)
    .maybeSingle();

  if (data?.resume_data) {
    loadFormData(data.resume_data);
  } else {
    addEducation(); // first-time user — add blank education entry
  }
};
