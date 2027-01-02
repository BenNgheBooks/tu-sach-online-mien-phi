(function () {
  const mount = document.getElementById("header-root");
  if (!mount) return;

  const USER_KEY = "bn_demo_user";
  const USERS_DB_KEY = "bn_users_db_v1";

  document.querySelectorAll(".top-banner-wrap").forEach((el) => {
    if (!mount.contains(el)) el.remove();
  });

  document.querySelectorAll("header.menu-bar").forEach((el) => {
    if (!mount.contains(el)) el.remove();
  });

  const styleId = "bn-header-style";
  let style = document.getElementById(styleId);
  if (!style) {
    style = document.createElement("style");
    style.id = styleId;
    document.head.appendChild(style);
  }

  style.textContent = `
    .top-banner-wrap {
      width: 100%; height: 80px; background: #133363;
      display: flex; justify-content: center; overflow: hidden;
    }
    .top-banner {
      width: 100%; max-width: 1920px; height: 80px; position: relative;
      display: flex; align-items: center; justify-content: center;
      color: #FAF8F5; background: linear-gradient(90deg, #133363, #1B4686, #133363);
    }
    .top-banner img { width: 100%; height: 80px; object-fit: cover; display: block; }
    .top-banner-fallback {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      padding: 0 16px; font-size: 13px; font-weight: 600; text-align: center;
    }
    .top-banner img.loaded + .top-banner-fallback { display: none; }

    .menu-bar {
      position: sticky; top: 0; z-index: 40;
      background: #1B4686; color: #FAF8F5;
      border-bottom: 1px solid rgba(250, 248, 245, 0.14);
    }
    .menu-inner {
      max-width: 1320px; margin: 0 auto; padding: 12px 24px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .menu-bar .brand-link,
    .menu-bar #logo-btn {
      background: transparent !important; border: 0 !important; outline: none !important;
      box-shadow: none !important; padding: 0 !important; color: #FAF8F5;
      font-size: 20px; font-weight: 700; cursor: pointer; text-decoration: none;
      display: inline-flex; align-items: center; gap: 10px; flex-shrink: 0;
    }
    .brand-mark {
      width: 30px; height: 30px; border-radius: 7px;
      background: #FAF8F5; color: #1B4686;
      display: inline-flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 800; flex-shrink: 0;
    }

    .desktop-nav { display: flex; align-items: center; gap: 18px; }
    .desktop-nav a {
      color: #FAF8F5; text-decoration: none; font-size: 14px; font-weight: 500;
      padding: 6px 2px; white-space: nowrap;
    }
    .desktop-nav a:hover { color: #EBD399; }

    .header-right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
    .nav-search { position: relative; width: 210px; flex-shrink: 0; }
    .nav-search input {
      width: 100%; padding: 7px 12px; border-radius: 8px;
      border: 1px solid rgba(250, 248, 245, 0.35);
      background: rgba(255, 255, 255, 0.14); color: #FAF8F5; font-size: 13px; outline: none;
      box-sizing: border-box;
    }
    .nav-search input::placeholder { color: rgba(250, 248, 245, 0.72); }
    .search-dropdown {
      position: absolute; top: calc(100% + 6px); right: 0; width: 320px; max-width: calc(100vw - 24px);
      max-height: 320px; overflow-y: auto; background: #FFFFFF; color: #162238;
      border: 1px solid #E6E1D8; border-radius: 10px;
      box-shadow: 0 14px 30px rgba(15, 23, 42, 0.22); display: none; z-index: 60;
    }
    .search-dropdown.open { display: block; }
    .search-item { padding: 10px 12px; border-bottom: 1px solid #F1ECE4; cursor: pointer; font-size: 13px; }
    .search-item:last-child { border-bottom: 0; }
    .search-item:hover { background: #FAF8F5; }

    .login-btn {
      color: #1B4686; background: #FAF8F5; font-size: 13px; font-weight: 600;
      border: 1px solid #FAF8F5; border-radius: 8px;
      padding: 7px 13px; cursor: pointer; white-space: nowrap; flex-shrink: 0;
      width: auto;
    }
    .login-btn:hover { color: #133363; background: #EBD399; border-color: #EBD399; }

    .menu-toggle {
      display: none; background: rgba(255, 255, 255, 0.14); color: #FAF8F5;
      border: 1px solid rgba(250, 248, 245, 0.35); border-radius: 8px;
      padding: 6px 10px; font-size: 18px; line-height: 1; cursor: pointer; flex-shrink: 0;
    }

    .mobile-drawer {
      display: none; flex-direction: column; padding: 10px 16px 16px; gap: 6px;
      border-top: 1px solid rgba(250, 248, 245, 0.18); background: #163A70;
    }
    .mobile-drawer.open { display: flex; }
    .mobile-drawer a {
      display: block; width: 100%; text-align: left; color: #FAF8F5; text-decoration: none;
      font-size: 15px; font-weight: 500; padding: 10px 8px; border-radius: 8px; box-sizing: border-box;
    }
    .mobile-drawer a:hover { background: rgba(255, 255, 255, 0.1); color: #EBD399; }

    /* Modal Đăng nhập / Đăng ký — màu chủ đạo cũ (#FAF8F5, #FFFFFF, #1B4686, #E6E1D8) */
    .bn-auth-backdrop {
      position: fixed; inset: 0; z-index: 200;
      background: rgba(11, 24, 46, 0.62); backdrop-filter: blur(3px);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .bn-auth-backdrop.open { display: flex; }
    .bn-auth-card {
      position: relative; width: 100%; max-width: 460px; max-height: 92vh; overflow-y: auto;
      background: #FAF8F5; color: #162238;
      border: 1px solid #E6E1D8; border-radius: 20px;
      padding: 28px 26px 24px; box-shadow: 0 24px 60px rgba(19, 51, 99, 0.28);
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    }
    .bn-auth-close {
      position: absolute; top: 16px; right: 16px;
      width: 32px; height: 32px; border-radius: 999px; border: 1px solid #E6E1D8;
      background: #FFFFFF; color: #1B4686;
      font-size: 18px; line-height: 1; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .bn-auth-close:hover { background: #EBD399; border-color: #EBD399; color: #133363; }
    .bn-auth-title { margin: 0 0 6px; text-align: center; font-size: 26px; font-weight: 800; color: #133363; }
    .bn-auth-sub { margin: 0 0 20px; text-align: center; font-size: 13.5px; color: #5C6B82; }
    .bn-auth-section-label { text-align: center; font-size: 15px; font-weight: 700; color: #1B4686; margin-bottom: 14px; }
    .bn-auth-field { position: relative; margin-bottom: 12px; }
    .bn-auth-input {
      width: 100%; padding: 14px 44px 14px 14px; border-radius: 12px;
      border: 1px solid #CBD5E1; background: #FFFFFF; color: #162238;
      font-size: 14.5px; outline: none; box-sizing: border-box;
    }
    .bn-auth-input:focus { border-color: #1B4686; box-shadow: 0 0 0 3px rgba(27, 70, 134, 0.12); }
    .bn-auth-input::placeholder { color: #64748B; }
    .bn-eye-btn {
      position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
      border: 0; background: transparent; color: #5C6B82; cursor: pointer;
      font-size: 16px; padding: 4px 6px;
    }
    .bn-eye-btn:hover { color: #1B4686; }
    .bn-auth-hint { font-size: 12px; color: #5C6B82; margin: -6px 0 12px 2px; }
    .bn-auth-row-right { display: flex; justify-content: flex-end; margin: -2px 0 14px; }
    .bn-auth-link {
      border: 0; background: transparent; color: #1B4686; font-weight: 700;
      font-size: 13.5px; cursor: pointer; padding: 0;
    }
    .bn-auth-link:hover { color: #133363; text-decoration: underline; }
    .bn-auth-check {
      display: flex; align-items: flex-start; gap: 10px;
      font-size: 13px; line-height: 1.45; color: #334155; margin-bottom: 12px; cursor: pointer;
    }
    .bn-auth-check input { width: 18px; height: 18px; margin-top: 2px; flex-shrink: 0; accent-color: #1B4686; cursor: pointer; }
    .bn-auth-check a { color: #1B4686; text-decoration: none; font-weight: 600; }
    .bn-auth-check a:hover { text-decoration: underline; }
    .bn-auth-error { min-height: 18px; font-size: 12.5px; color: #B91C1C; margin-bottom: 8px; }
    .bn-auth-submit {
      width: 100%; padding: 13px 16px; border-radius: 999px; border: 0;
      background: #1B4686; color: #FAF8F5; font-size: 15.5px; font-weight: 700;
      cursor: pointer; transition: background 0.15s, color 0.15s;
    }
    .bn-auth-submit:hover { background: #EBD399; color: #133363; }
    .bn-auth-divider { text-align: center; font-size: 13.5px; color: #5C6B82; margin: 18px 0 12px; font-weight: 600; }
    .bn-social-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .bn-social-btn {
      padding: 11px 12px; border-radius: 999px;
      border: 1px solid #E6E1D8; background: #FFFFFF; color: #162238;
      font-size: 14px; font-weight: 700; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    }
    .bn-social-btn:hover { background: #F1ECE4; border-color: #1B4686; color: #1B4686; }
    .bn-auth-footer { margin-top: 18px; text-align: center; font-size: 13.5px; color: #5C6B82; }

    @media (max-width: 1024px) {
      .desktop-nav { display: none; }
      .menu-toggle { display: inline-flex; align-items: center; justify-content: center; }
      .menu-inner { padding: 10px 14px; gap: 8px; }
      .brand-text { display: none; }
      .header-right { flex: 1; min-width: 0; justify-content: flex-end; gap: 6px; }
      .nav-search { flex: 1 1 auto; width: auto; min-width: 90px; position: static; }
      .nav-search input { padding: 7px 9px; font-size: 16px; }
      .search-dropdown { left: 12px; right: 12px; width: auto; max-width: none; }
      .login-btn { padding: 7px 10px; font-size: 12px; }
    }
    @media (max-width: 900px) {
      .top-banner-wrap, .top-banner, .top-banner img { height: 52px; }
    }
  `;

  mount.innerHTML = `
    <div class="top-banner-wrap">
      <div class="top-banner">
        <img src="assets/top-banner-1920x80.png" alt="Top Banner Bến Nghé Books" onload="this.classList.add('loaded')" onerror="this.remove()" />
        <div class="top-banner-fallback">Bến Nghé Books — Tủ sách tuyển chọn &amp; cộng đồng đọc</div>
      </div>
    </div>
    <header class="menu-bar">
      <div class="menu-inner">
        <a class="brand-link" id="logo-btn" href="index.html" aria-label="Bến Nghé Books">
          <span class="brand-mark">BN</span>
          <span class="brand-text">Bến Nghé Books</span>
        </a>

        <nav class="desktop-nav" aria-label="Điều hướng chính">
          <a href="ebooks.html">Sách Trực Tuyến</a>
          <a href="reviews.html">Tóm tắt sách</a>
          <a href="news.html">Bản tin</a>
          <a href="https://bennghebooks.com" target="_blank" rel="noopener">Bến Nghé Books</a>
        </nav>

        <div class="header-right">
          <div class="nav-search">
            <input type="search" id="menu-search" placeholder="Tìm sách..." autocomplete="off" />
            <div class="search-dropdown" id="search-dropdown"></div>
          </div>
          <div id="bn-user-menu-root"></div>
          <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Mở menu">&#9776;</button>
        </div>
      </div>

      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Menu di động">
        <a href="ebooks.html">Sách Trực Tuyến</a>
        <a href="reviews.html">Tóm tắt sách</a>
        <a href="news.html">Bản tin</a>
        <a href="https://bennghebooks.com" target="_blank" rel="noopener">Bến Nghé Books</a>
      </nav>
    </header>
  `;

  let authBackdrop = document.getElementById("bn-header-auth-backdrop");
  if (!authBackdrop) {
    authBackdrop = document.createElement("div");
    authBackdrop.id = "bn-header-auth-backdrop";
    authBackdrop.className = "bn-auth-backdrop";
    authBackdrop.setAttribute("role", "dialog");
    authBackdrop.setAttribute("aria-modal", "true");
    authBackdrop.innerHTML = `
      <div class="bn-auth-card">
        <button type="button" class="bn-auth-close" id="bn-auth-close" aria-label="Đóng">&times;</button>

        <div id="bn-login-view">
          <h2 class="bn-auth-title">Đăng nhập</h2>
          <p class="bn-auth-sub">Chọn phương thức đăng nhập</p>
          <div class="bn-auth-section-label">Đăng nhập với mật khẩu</div>

          <form id="bn-login-form">
            <div class="bn-auth-field">
              <input type="text" class="bn-auth-input" id="bn-login-account" placeholder="Tên đăng nhập / Email / Số điện thoại" required />
            </div>
            <div class="bn-auth-field">
              <input type="password" class="bn-auth-input" id="bn-login-pass" placeholder="Mật khẩu" required />
              <button type="button" class="bn-eye-btn" data-eye="bn-login-pass" title="Hiện/ẩn mật khẩu">👁</button>
            </div>
            <div class="bn-auth-row-right">
              <button type="button" class="bn-auth-link" id="bn-forgot-btn">Quên mật khẩu</button>
            </div>
            <label class="bn-auth-check">
              <input type="checkbox" id="bn-login-agree" required />
              <span>Tôi đã đọc và đồng ý với <a href="terms.html" target="_blank" rel="noopener">Điều khoản sử dụng</a>, <a href="privacy.html" target="_blank" rel="noopener">Chính sách bảo mật thông tin</a> của Bến Nghé Books</span>
            </label>
            <div class="bn-auth-error" id="bn-login-error"></div>
            <button type="submit" class="bn-auth-submit">Đăng nhập</button>
          </form>

          <div class="bn-auth-divider">Hoặc đăng nhập với</div>
          <div class="bn-social-row">
            <button type="button" class="bn-social-btn" data-social="Facebook"><strong>f</strong> Facebook</button>
            <button type="button" class="bn-social-btn" data-social="Google"><strong>G</strong> Google</button>
          </div>

          <div class="bn-auth-footer">
            Chưa có tài khoản? <button type="button" class="bn-auth-link" id="bn-to-register">Đăng ký ngay</button>
          </div>
        </div>

        <div id="bn-register-view" style="display:none;">
          <h2 class="bn-auth-title">Đăng ký tài khoản</h2>
          <p class="bn-auth-sub">Đăng ký để mua và theo dõi quá trình đọc sách</p>

          <form id="bn-register-form">
            <div class="bn-auth-field">
              <input type="text" class="bn-auth-input" id="bn-reg-phone" placeholder="Số điện thoại hoặc Email" required />
            </div>
            <div class="bn-auth-field">
              <input type="password" class="bn-auth-input" id="bn-reg-pass" placeholder="Mật khẩu" minlength="6" required />
              <button type="button" class="bn-eye-btn" data-eye="bn-reg-pass" title="Hiện/ẩn mật khẩu">👁</button>
            </div>
            <div class="bn-auth-hint">Mật khẩu bao gồm ít nhất 6 ký tự</div>
            <div class="bn-auth-field">
              <input type="password" class="bn-auth-input" id="bn-reg-repass" placeholder="Nhập lại mật khẩu" minlength="6" required />
              <button type="button" class="bn-eye-btn" data-eye="bn-reg-repass" title="Hiện/ẩn mật khẩu">👁</button>
            </div>
            <div class="bn-auth-hint">Mật khẩu bao gồm ít nhất 6 ký tự</div>

            <label class="bn-auth-check">
              <input type="checkbox" id="bn-reg-agree" required />
              <span>Tôi đã đọc và đồng ý với <a href="terms.html" target="_blank" rel="noopener">Điều khoản sử dụng</a>, <a href="privacy.html" target="_blank" rel="noopener">Chính sách bảo mật thông tin</a> của Bến Nghé Books</span>
            </label>
            <label class="bn-auth-check">
              <input type="checkbox" id="bn-reg-marketing" />
              <span>(Không bắt buộc) Tôi đồng ý cho Bến Nghé Books sử dụng dữ liệu cá nhân để gợi ý nội dung và gửi thông báo phù hợp.</span>
            </label>

            <div class="bn-auth-error" id="bn-reg-error"></div>
            <button type="submit" class="bn-auth-submit">Đăng ký</button>
          </form>

          <div class="bn-auth-divider">Hoặc đăng ký với</div>
          <div class="bn-social-row">
            <button type="button" class="bn-social-btn" data-social="Facebook"><strong>f</strong> Facebook</button>
            <button type="button" class="bn-social-btn" data-social="Google"><strong>G</strong> Google</button>
          </div>

          <div class="bn-auth-footer">
            Bạn đã có tài khoản? <button type="button" class="bn-auth-link" id="bn-to-login">Đăng nhập ngay</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(authBackdrop);
  }

  function openAuthModal(mode = "login") {
    const loginView = document.getElementById("bn-login-view");
    const regView = document.getElementById("bn-register-view");
    if (mode === "register") {
      loginView.style.display = "none";
      regView.style.display = "block";
    } else {
      loginView.style.display = "block";
      regView.style.display = "none";
    }
    document.getElementById("bn-login-error").textContent = "";
    document.getElementById("bn-reg-error").textContent = "";
    authBackdrop.classList.add("open");
  }

  function closeAuthModal() {
    authBackdrop.classList.remove("open");
  }

  function finishAuth(account, displayName) {
    const cleanAcc = String(account || "").trim();
    const name = (displayName || (cleanAcc.includes("@") ? cleanAcc.split("@")[0] : cleanAcc) || "Độc giả").trim();
    const userObj = { id: "u_" + cleanAcc, name, email: cleanAcc };
    localStorage.setItem(USER_KEY, JSON.stringify(userObj));
    closeAuthModal();
    syncUserMenu();
    window.dispatchEvent(new CustomEvent("bn:auth-changed", { detail: userObj }));
  }

  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  toggle.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  function syncUserMenu() {
    if (window.BNUserMenu && typeof window.BNUserMenu.render === "function") {
      window.BNUserMenu.render("bn-user-menu-root");
      const loginBtn = document.getElementById("login-btn");
      if (loginBtn && !loginBtn.dataset.bnBound) {
        loginBtn.className = "login-btn";
        loginBtn.dataset.bnBound = "1";
        loginBtn.addEventListener("click", () => {
          drawer.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          openAuthModal("login");
        });
      }
      return true;
    }
    return false;
  }

  if (!syncUserMenu()) {
    const existingScript = document.querySelector('script[src*="user-menu.js"]');
    if (existingScript) {
      existingScript.addEventListener("load", syncUserMenu, { once: true });
    } else {
      const s = document.createElement("script");
      s.src = "user-menu.js";
      s.onload = syncUserMenu;
      document.head.appendChild(s);
    }
  }

  document.getElementById("login-backdrop")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove("open");
  });
  window.addEventListener("bn:open-auth", (e) => openAuthModal(e.detail?.mode || "login"));
  window.addEventListener("bn:auth-changed", syncUserMenu);
  window.addEventListener("storage", (e) => {
    if (e.key === USER_KEY || e.key === "bn_inline_comments") syncUserMenu();
  });

  document.getElementById("bn-auth-close")?.addEventListener("click", closeAuthModal);
  authBackdrop.addEventListener("click", (e) => { if (e.target === authBackdrop) closeAuthModal(); });

  document.getElementById("bn-to-register")?.addEventListener("click", () => openAuthModal("register"));
  document.getElementById("bn-to-login")?.addEventListener("click", () => openAuthModal("login"));

  authBackdrop.querySelectorAll("[data-eye]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const inp = document.getElementById(btn.dataset.eye);
      if (!inp) return;
      inp.type = inp.type === "password" ? "text" : "password";
    });
  });

  document.getElementById("bn-forgot-btn")?.addEventListener("click", () => {
    const acc = document.getElementById("bn-login-account").value.trim();
    document.getElementById("bn-login-error").textContent = acc
      ? `Hướng dẫn khôi phục mật khẩu đã được ghi nhận cho "${acc}".`
      : "Vui lòng nhập tên đăng nhập / email / số điện thoại trước.";
  });

  document.getElementById("bn-login-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const acc = document.getElementById("bn-login-account").value.trim();
    const pass = document.getElementById("bn-login-pass").value;
    const agree = document.getElementById("bn-login-agree").checked;
    if (!agree) {
      document.getElementById("bn-login-error").textContent = "Bạn cần đồng ý với Điều khoản sử dụng và Chính sách bảo mật.";
      return;
    }
    const users = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "{}");
    const existing = users[acc.toLowerCase()];
    if (existing && existing.password && existing.password !== pass) {
      document.getElementById("bn-login-error").textContent = "Mật khẩu chưa chính xác.";
      return;
    }
    e.target.reset();
    finishAuth(acc, existing?.name);
  });

  document.getElementById("bn-register-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const acc = document.getElementById("bn-reg-phone").value.trim();
    const pass = document.getElementById("bn-reg-pass").value;
    const repass = document.getElementById("bn-reg-repass").value;
    const agree = document.getElementById("bn-reg-agree").checked;
    const marketing = document.getElementById("bn-reg-marketing").checked;

    if (pass.length < 6) {
      document.getElementById("bn-reg-error").textContent = "Mật khẩu phải có ít nhất 6 ký tự.";
      return;
    }
    if (pass !== repass) {
      document.getElementById("bn-reg-error").textContent = "Nhập lại mật khẩu không khớp.";
      return;
    }
    if (!agree) {
      document.getElementById("bn-reg-error").textContent = "Bạn cần đồng ý với Điều khoản sử dụng và Chính sách bảo mật.";
      return;
    }

    const users = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "{}");
    const name = acc.includes("@") ? acc.split("@")[0] : `Độc giả ${acc.slice(-4)}`;
    users[acc.toLowerCase()] = { name, password: pass, marketing };
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));

    e.target.reset();
    finishAuth(acc, name);
  });

  authBackdrop.querySelectorAll("[data-social]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const provider = btn.dataset.social;
      finishAuth(`${provider.toLowerCase()}@bennghebooks.com`, `Tài khoản ${provider}`);
    });
  });

  const logoBtn = document.getElementById("logo-btn");
  logoBtn?.addEventListener("click", (e) => {
    const popupBackdrop = document.getElementById("popup-backdrop");
    if (popupBackdrop) {
      e.preventDefault();
      popupBackdrop.classList.add("open");
    }
  });

  const searchInput = document.getElementById("menu-search");
  const searchDropdown = document.getElementById("search-dropdown");
  const stripVN = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  searchInput?.addEventListener("input", () => {
    const books = window.BOOKS || [];
    const q = searchInput.value.trim();
    if (!q || !books.length) { searchDropdown.classList.remove("open"); return; }
    const qNorm = stripVN(q);
    const matches = books.filter((b) => stripVN(`${b.title} ${b.author}`).includes(qNorm)).slice(0, 8);
    searchDropdown.innerHTML = matches.length
      ? matches.map((b) => `<div class="search-item" data-id="${esc(b.id)}"><strong>${esc(b.title)}</strong><br><span style="color:#5C6B82">${esc(b.author)}</span></div>`).join("")
      : `<div class="search-item" style="color:#5C6B82">Không tìm thấy sách phù hợp.</div>`;
    searchDropdown.querySelectorAll("[data-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const book = books.find((b) => String(b.id) === el.dataset.id);
        searchDropdown.classList.remove("open");
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        if (!book) return;
        if (typeof window.openBookModal === "function") window.openBookModal(book);
        else if (typeof window.openDetailModal === "function") window.openDetailModal(book);
        else location.href = `book.html?id=${encodeURIComponent(book.id)}`;
      });
    });
    searchDropdown.classList.add("open");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search")) {
      searchDropdown.classList.remove("open");
    }
  });
})();
