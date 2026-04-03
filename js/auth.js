/* auth.js — runs only on index.html */

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(function(b){ b.classList.remove('active'); });
  document.querySelectorAll('.form-section').forEach(function(f){ f.classList.remove('active'); });
  document.querySelector('.tab-btn:' + (tab === 'login' ? 'first-child' : 'last-child')).classList.add('active');
  document.getElementById(tab + 'Form').classList.add('active');
  setMsg('loginError','',''); setMsg('signupError','','');
}

function togglePassword(id) {
  var i = document.getElementById(id);
  if (i) i.type = i.type === 'password' ? 'text' : 'password';
}

// Password strength
var _spw = document.getElementById('signupPassword');
if (_spw) {
  _spw.addEventListener('input', function () {
    var fill = document.querySelector('.strength-fill');
    if (!fill) return;
    var v = this.value, s = 0;
    if (v.length >= 6) s++;
    if (/[A-Z]/.test(v)) s++;
    if (/[0-9]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    fill.style.width = (s * 25) + '%';
    fill.style.background = ['#ef4444','#ef4444','#f59e0b','#3b82f6','#10b981'][s];
  });
}

function setMsg(id, msg, color) {
  var el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.color = color || '#ef4444'; }
}

function setBtn(btn, busy, label) {
  if (!btn) return;
  btn.disabled = busy;
  btn.innerHTML = busy
    ? '<span class="spinner"></span> Please wait...'
    : '<span>' + label + '</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
}

async function signInWithGoogle() {
  var r = await window._supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin + '/dashboard.html' }
  });
  if (r.error) setMsg('loginError', r.error.message, '#ef4444');
}

async function loginUser() {
  var email    = (document.getElementById('loginEmail').value || '').trim();
  var password =  document.getElementById('loginPassword').value || '';
  var btn      =  document.querySelector('#loginForm .primary-btn');
  if (!email || !password) { setMsg('loginError','Please fill in all fields.','#ef4444'); return; }
  setBtn(btn, true, 'Sign In');

  var result = await window._supabase.auth.signInWithPassword({ email: email, password: password });
  if (result.error) {
    var m = result.error.message;
    if (m.includes('Invalid login credentials')) m = 'Incorrect email or password.';
    if (m.includes('Email not confirmed'))       m = 'Please confirm your email first.';
    setMsg('loginError', m, '#ef4444');
    setBtn(btn, false, 'Sign In');
    return;
  }

  // Session is now in localStorage — navigate to dashboard
  window.location.href = 'dashboard.html';
}

async function registerUser() {
  var first    = (document.getElementById('signupFirst').value || '').trim();
  var email    = (document.getElementById('signupEmail').value || '').trim();
  var password =  document.getElementById('signupPassword').value || '';
  var last     = (document.getElementById('signupLast').value || '').trim();
  var btn      =  document.querySelector('#signupForm .primary-btn');
  if (!first || !email || !password) { setMsg('signupError','Please fill in required fields.','#ef4444'); return; }
  if (password.length < 6) { setMsg('signupError','Password must be at least 6 characters.','#ef4444'); return; }
  setBtn(btn, true, 'Create Account');

  var result = await window._supabase.auth.signUp({ email: email, password: password });
  if (result.error) {
    var m = result.error.message.toLowerCase().includes('already')
      ? 'This email is already registered. Try signing in.'
      : result.error.message;
    setMsg('signupError', m, '#ef4444');
    setBtn(btn, false, 'Create Account');
    return;
  }

  if (result.data.session) {
    // Email confirmation OFF — immediately logged in
    _upsertUser(result.data.user, first + ' ' + last);
    window.location.href = 'dashboard.html';
  } else {
    setMsg('signupError', '✅ Account created! Check your email to confirm, then sign in.', '#10b981');
    setBtn(btn, false, 'Create Account');
  }
}

function _upsertUser(user, name) {
  if (!user) return;
  window._supabase.from('users').upsert({
    id: user.id,
    email: user.email,
    display_name: name || (user.user_metadata && user.user_metadata.full_name) || user.email.split('@')[0],
    created_at: new Date().toISOString()
  }, { onConflict: 'id' }).then(function(){}).catch(function(){});
}

// If already logged in when visiting index.html, skip to dashboard
window._supabase.auth.getSession().then(function(r) {
  if (r.data && r.data.session) window.location.href = 'dashboard.html';
});
