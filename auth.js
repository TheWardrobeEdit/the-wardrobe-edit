(function () {
  const client = () => window.tweSupabase, $ = id => document.getElementById(id);
  function show(type, msg) { const el = $("message"); if (el) { el.className = "message show " + type; el.textContent = msg; } }
  function ready() {
    if (!window.tweSupabaseReady) { show("error", "The website connection is not configured. Check assets/config.js."); return false; }
    return true;
  }
  const register = $("registerForm");
  if (register) register.addEventListener("submit", async e => {
    e.preventDefault(); if (!ready()) return;
    const email = $("email").value.trim(), password = $("password").value;
    if (password.length < 8) return show("error", "Use a password with at least 8 characters.");
    if (password !== $("confirmPassword").value) return show("error", "The passwords do not match.");
    const btn = register.querySelector("button[type=submit]"); btn.disabled = true;
    try {
      const { data, error } = await client().auth.signUp({ email, password,
        options: { emailRedirectTo: location.origin + "/dashboard.html" } });
      if (error) throw error;
      if (data.session) { location.href = "dashboard.html"; return; }
      show("success", "Account created. Check your email for the verification link, then sign in.");
      register.reset();
    } catch (err) { show("error", err.message || "Registration failed."); }
    finally { btn.disabled = false; }
  });
  const login = $("loginForm");
  if (login) login.addEventListener("submit", async e => {
    e.preventDefault(); if (!ready()) return;
    const btn = login.querySelector("button[type=submit]"); btn.disabled = true;
    try {
      const { error } = await client().auth.signInWithPassword({
        email: $("email").value.trim(), password: $("password").value });
      if (error) throw error; location.href = "dashboard.html";
    } catch (err) { show("error", err.message || "Unable to sign in."); }
    finally { btn.disabled = false; }
  });
  const reset = $("resetForm");
  if (reset) reset.addEventListener("submit", async e => {
    e.preventDefault(); if (!ready()) return;
    try {
      const { error } = await client().auth.resetPasswordForEmail($("email").value.trim(),
        { redirectTo: location.origin + "/reset-password.html" });
      if (error) throw error; show("success", "If an account exists for that email, a reset link has been sent.");
    } catch (err) { show("error", err.message || "Could not request a reset link."); }
  });
  const update = $("updatePasswordForm");
  if (update) update.addEventListener("submit", async e => {
    e.preventDefault(); if (!ready()) return;
    const password = $("password").value;
    if (password.length < 8) return show("error", "Use a password with at least 8 characters.");
    try {
      const { error } = await client().auth.updateUser({ password });
      if (error) throw error; show("success", "Password updated. You can now sign in.");
    } catch (err) { show("error", err.message || "Could not update password."); }
  });
})();
