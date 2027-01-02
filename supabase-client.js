(function () {
  const SUPABASE_URL = "https://ncjzzsjfqomxslhduvrf.supabase.co";
  const SUPABASE_ANON_KEY = "DAN_PUBLISHABLE_HOAC_ANON_KEY_VAO_DAY";

  const sdkReady = new Promise((resolve) => {
    if (window.supabase?.createClient) return resolve();
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    s.onload = resolve;
    document.head.appendChild(s);
  });

  let clientPromise = null;
  function getClient() {
    if (!clientPromise) {
      clientPromise = sdkReady.then(() =>
        window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
      );
    }
    return clientPromise;
  }

  async function syncSessionCache(session) {
    if (session?.user) {
      const sb = await getClient();
      const { data: prof } = await sb
        .from("profiles")
        .select("display_name, role")
        .eq("id", session.user.id)
        .maybeSingle();

      const cached = {
        id: session.user.id,
        email: session.user.email || "",
        name: prof?.display_name || session.user.email?.split("@")[0] || "Độc giả",
        role: prof?.role || "user"
      };
      localStorage.setItem("bn_demo_user", JSON.stringify(cached));
    } else {
      localStorage.removeItem("bn_demo_user");
    }
    window.dispatchEvent(new Event("bn:auth-changed"));
  }

  getClient().then(async (sb) => {
    const { data } = await sb.auth.getSession();
    await syncSessionCache(data.session);
    sb.auth.onAuthStateChange((_event, session) => {
      syncSessionCache(session);
    });
  });

  window.BNBackend = {
    getClient,
    async signIn(email, password) {
      const sb = await getClient();
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await syncSessionCache(data.session);
      return data.user;
    },
    async signUp(email, password, displayName) {
      const sb = await getClient();
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName || email.split("@")[0] } }
      });
      if (error) throw error;
      if (data.session) await syncSessionCache(data.session);
      return data;
    },
    async signOut() {
      const sb = await getClient();
      await sb.auth.signOut();
      localStorage.removeItem("bn_demo_user");
      window.dispatchEvent(new Event("bn:auth-changed"));
    }
  };
})();
