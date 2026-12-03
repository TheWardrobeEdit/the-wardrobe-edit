(function () {
  const KEYS = {
    wardrobe: "twe_wardrobe", plans: "twe_plans", wishes: "twe_wishes",
    savedLooks: "twe_savedLooks", dna: "twe_dna", history: "twe_history",
    disliked: "twe_disliked", feedback: "twe_feedback"
  };
  const DEFAULTS = {
    twe_wardrobe: [], twe_plans: [], twe_wishes: [], twe_savedLooks: [],
    twe_dna: { aesthetic: "Quiet luxury", silhouette: "Clean & refined",
      branding: "Minimal / no visible logos", palette: "Understated neutrals" },
    twe_history: [], twe_disliked: [], twe_feedback: {}
  };
  function showError(error) {
    console.error("Wardrobe account setup failed:", error);
    const details = [error && error.message, error && error.details, error && error.hint,
      error && error.code ? "Error code: " + error.code : ""].filter(Boolean).join("\n\n")
      || "No additional error information was provided.";
    document.body.innerHTML = '<main style="background:#080909;color:#f4f0e6;min-height:100vh;padding:32px;font-family:Arial,sans-serif"><h2 style="color:#f2d27a">Account connection problem</h2><p>Your wardrobe has not been loaded. No account data has been overwritten.</p><pre id="errorDetails" style="white-space:pre-wrap;overflow-wrap:anywhere;background:#191916;padding:14px;border-radius:8px"></pre><button onclick="location.reload()">Try again</button></main>';
    document.getElementById("errorDetails").textContent = details;
  }
  window.__TWE_BOOTSTRAP = (async function () {
    const client = window.tweSupabase;
    if (!client) throw new Error("Supabase connection is unavailable. Check the project configuration and client scripts.");
    const { data: sessionData, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw sessionError;
    const session = sessionData.session;
    if (!session) { window.location.replace("login.html"); return false; }
    const userId = session.user.id;
    const { data: profile, error: readError } = await client.from("style_profiles")
      .select("data").eq("user_id", userId).maybeSingle();
    if (readError) throw readError;
    let accountData;
    if (profile && profile.data) accountData = { ...DEFAULTS, ...profile.data };
    else {
      accountData = { ...DEFAULTS };
      const { error: createError } = await client.from("style_profiles").upsert({
        user_id: userId, data: accountData, updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (createError) throw createError;
    }
    const originalSetItem = Storage.prototype.setItem;
    Object.keys(KEYS).forEach(name => {
      const key = KEYS[name];
      originalSetItem.call(localStorage, key,
        JSON.stringify(accountData[key] !== undefined ? accountData[key] : DEFAULTS[key]));
    });
    let saveTimer = null, saveQueue = Promise.resolve();
    async function syncAccount() {
      const snapshot = {};
      Object.keys(KEYS).forEach(name => {
        const key = KEYS[name];
        try { snapshot[key] = JSON.parse(localStorage.getItem(key)); }
        catch (_) { snapshot[key] = DEFAULTS[key]; }
      });
      saveQueue = saveQueue.then(async () => {
        const { error } = await client.from("style_profiles").upsert({
          user_id: userId, data: snapshot, updated_at: new Date().toISOString()
        }, { onConflict: "user_id" });
        if (error) console.error("Wardrobe sync failed:", error);
      }).catch(error => console.error("Wardrobe sync failed:", error));
      await saveQueue;
    }
    Storage.prototype.setItem = function (key, value) {
      originalSetItem.call(this, key, value);
      if (this === localStorage && Object.values(KEYS).includes(key)) {
        clearTimeout(saveTimer); saveTimer = setTimeout(syncAccount, 700);
      }
    };
    console.log("Wardrobe account sync ready.");
    return true;
  })().catch(error => { showError(error); throw error; });
})();
