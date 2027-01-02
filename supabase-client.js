(function () {
  const SUPABASE_URL = "https://ncjzzsjfqomxslhduvrf.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5janp6c2pmcW9teHNsaGR1dnJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg4NjEzMDcsImV4cCI6MjExNDQzNzMwN30.3NRMc49J2n1lvQU1Y3MfOUmr3TlzTwizikEdzrmXdc0";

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
