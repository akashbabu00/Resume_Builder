/*
  page-init.js — Auth guard for dashboard / builder / preview
  
  Uses onAuthStateChange as the PRIMARY auth check.
  This fires synchronously with INITIAL_SESSION on every page load
  — even right after login — because Supabase v2 broadcasts the
  session to all tabs/pages via localStorage events.
  
  A full-screen overlay hides the page until auth resolves,
  preventing any visible flash.
*/
(function () {
  // Show full-screen loading overlay immediately
  var overlay = document.createElement('div');
  overlay.style.cssText = [
    'position:fixed', 'inset:0', 'z-index:99999',
    'background:#0f0e17',
    'display:flex', 'flex-direction:column',
    'align-items:center', 'justify-content:center', 'gap:20px'
  ].join(';');
  overlay.innerHTML =
    '<svg width="44" height="44" viewBox="0 0 36 36" fill="none">' +
      '<rect width="36" height="36" rx="10" fill="url(#pg)"/>' +
      '<path d="M9 10h12M9 15h18M9 20h14M9 25h10" stroke="white" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="27" cy="10" r="3" fill="white" opacity=".9"/>' +
      '<defs><linearGradient id="pg" x1="0" y1="0" x2="36" y2="36">' +
        '<stop stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/>' +
      '</linearGradient></defs>' +
    '</svg>' +
    '<div id="_pgSpinner" style="width:32px;height:32px;border:3px solid rgba(255,255,255,.12);border-top-color:#6366f1;border-radius:50%"></div>' +
    '<style>#_pgSpinner{animation:_pgs .7s linear infinite}@keyframes _pgs{to{transform:rotate(360deg)}}</style>';
  document.body.appendChild(overlay);

  var done = false;

  // Safety net: if nothing fires in 6 seconds, go to login
  var timer = setTimeout(function () {
    if (!done) { done = true; window.location.href = 'index.html'; }
  }, 6000);

  window._supabase.auth.onAuthStateChange(function (event, session) {
    if (done) {
      // Already initialised — only watch for logout
      if (event === 'SIGNED_OUT') window.location.href = 'index.html';
      return;
    }

    // INITIAL_SESSION fires once on every page load
    // TOKEN_REFRESHED / SIGNED_IN also carry a valid session
    if (session && session.user) {
      done = true;
      clearTimeout(timer);
      window._currentUser = session.user;
      overlay.remove();
      if (typeof window.initPage === 'function') {
        window.initPage(session.user);
      }
      return;
    }

    // No session on INITIAL_SESSION = truly not logged in
    if (event === 'INITIAL_SESSION' && !session) {
      done = true;
      clearTimeout(timer);
      window.location.href = 'index.html';
    }
  });
})();
