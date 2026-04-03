// Creates window._supabase — runs on every page before any other JS
(function () {
  if (window._supabase) return;
  window._supabase = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
    auth: {
      persistSession:    true,
      autoRefreshToken:  true,
      detectSessionInUrl: true,
      storageKey: 'resumeforge-auth'   // explicit key avoids any localStorage collision
    }
  });
})();
