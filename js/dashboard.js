/* dashboard.js */
var SECTIONS = [
  { key:'personalInfo', label:'Personal Info', icon:'👤' },
  { key:'education',    label:'Education',     icon:'🎓' },
  { key:'skills',       label:'Skills',        icon:'⚡' },
  { key:'experience',   label:'Experience',    icon:'💼' },
  { key:'projects',     label:'Projects',      icon:'🚀' },
  { key:'achievements', label:'Achievements',  icon:'🏆' },
];

function getGreeting() {
  var h = new Date().getHours();
  return h < 12 ? 'Good morning 👋' : h < 17 ? 'Good afternoon 👋' : 'Good evening 👋';
}

function isSectionDone(data, key) {
  switch(key) {
    case 'personalInfo':  return !!(data.fullName && data.email);
    case 'education':     return !!(data.education && data.education.length);
    case 'skills':        return !!(data.skills && (data.skills.tech && data.skills.tech.length || data.skills.tools && data.skills.tools.length));
    case 'experience':    return !!(data.experience && data.experience.length);
    case 'projects':      return !!(data.projects && data.projects.length);
    case 'achievements':  return !!(data.certs && data.certs.length || data.extraCurricular);
    default: return false;
  }
}

function updateCompletion(data) {
  var done = SECTIONS.filter(function(s){ return isSectionDone(data, s.key); }).length;
  var pct  = Math.round((done / SECTIONS.length) * 100);
  var pEl  = document.getElementById('completionPct');
  var lEl  = document.getElementById('ringLabel');
  if (pEl) pEl.textContent = pct + '%';
  if (lEl) lEl.textContent = pct + '%';
  var ring = document.getElementById('ringFill');
  if (ring) {
    ring.style.strokeDashoffset = 251.2 - (pct / 100) * 251.2;
    var svg = ring.closest('svg');
    if (svg && !svg.querySelector('defs')) {
      svg.insertAdjacentHTML('afterbegin',
        '<defs><linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '<stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#8b5cf6"/>' +
        '</linearGradient></defs>');
    }
  }
  var cl = document.getElementById('sectionChecklist');
  if (cl) {
    cl.innerHTML = SECTIONS.map(function(s){
      return '<div class="checklist-item"><div class="check-dot' + (isSectionDone(data,s.key)?' done':'') + '"></div><span>' + s.icon + ' ' + s.label + '</span></div>';
    }).join('');
  }
}

function renderSections(data) {
  var grid = document.getElementById('sectionsGrid');
  if (!grid) return;
  grid.innerHTML = SECTIONS.map(function(s){
    var done = isSectionDone(data, s.key);
    return '<div class="section-item' + (done?' done':'') + '" onclick="window.location.href=\'builder.html\'">' +
      '<div class="section-item-icon">' + s.icon + '</div>' +
      '<h4>' + s.label + '</h4>' +
      '<p class="section-status">' + (done ? '✓ Completed' : 'Click to fill') + '</p>' +
      '</div>';
  }).join('');
}

function goToBuilder()    { window.location.href = 'builder.html'; }
function toggleUserMenu() { var m = document.getElementById('userMenu'); if(m) m.classList.toggle('open'); }

document.addEventListener('click', function(e) {
  if (!e.target.closest('.user-avatar') && !e.target.closest('.user-menu')) {
    var m = document.getElementById('userMenu');
    if (m) m.classList.remove('open');
  }
});

function signOut() {
  window._supabase.auth.signOut().then(function(){ window.location.href = 'index.html'; });
}

function showToast(msg, type) {
  var c = document.getElementById('toastContainer');
  if (!c) return;
  var t = document.createElement('div');
  t.className = 'toast ' + (type||'info');
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(function(){ t.remove(); }, 3500);
}

// Called by page-init.js once session confirmed
window.initPage = async function(user) {
  var name = (user.user_metadata && user.user_metadata.full_name) || user.email.split('@')[0];
  var el   = function(id){ return document.getElementById(id); };
  if (el('heroGreeting')) el('heroGreeting').textContent = getGreeting();
  if (el('heroName'))     el('heroName').textContent     = 'Welcome back, ' + name.split(' ')[0] + '!';
  if (el('navUserName'))  el('navUserName').textContent  = name;
  if (el('userAvatar'))   el('userAvatar').textContent   = name[0].toUpperCase();

  var res = await window._supabase.from('resumes').select('resume_data').eq('user_id', user.id).maybeSingle();
  var resumeData = (res.data && res.data.resume_data) || {};
  window._resumeData = resumeData;
  updateCompletion(resumeData);
  renderSections(resumeData);
};
