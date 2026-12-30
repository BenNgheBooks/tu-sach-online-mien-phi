(function () {
  const mount = document.getElementById("header-root");
  if (!mount) return;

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

    .desktop-nav {
      display: flex; align-items: center; gap: 18px;
    }
    .desktop-nav a {
      color: #FAF8F5; text-decoration: none; font-size: 14px; font-weight: 500;
      padding: 6px 2px; white-space: nowrap;
    }
    .desktop-nav a:hover { color: #EBD399; }

    .header-right {
      display: flex; align-items: center; gap: 10px; flex-shrink: 0;
    }
    .nav-search {
      position: relative; width: 210px; flex-shrink: 0;
    }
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
      color: #FAF8F5; background: transparent; font-size: 13px; font-weight: 600;
      border: 1px solid rgba(250, 248, 245, 0.45); border-radius: 8px;
      padding: 7px 13px; cursor: pointer; white-space: nowrap; flex-shrink: 0;
      width: auto;
    }
    .login-btn:hover { color: #EBD399; border-color: #EBD399; }

    .menu-toggle {
      display: none; background: rgba(255, 255, 255, 0.14); color: #FAF8F5;
      border: 1px solid rgba(250, 248, 245, 0.35); border-radius: 8px;
      padding: 6px 10px; font-size: 18px; line-height: 1; cursor: pointer; flex-shrink: 0;
    }

    /* Drawer thẳng đứng cho mobile & cửa sổ hẹp */
    .mobile-drawer {
      display: none;
      flex-direction: column;
      padding: 10px 16px 16px;
      gap: 6px;
      border-top: 1px solid rgba(250, 248, 245, 0.18);
      background: #163A70;
    }
    .mobile-drawer.open { display: flex; }
    .mobile-drawer a,
    .mobile-drawer .drawer-btn {
      display: block;
      width: 100%;
      text-align: left;
      color: #FAF8F5;
      text-decoration: none;
      font-size: 15px;
      font-weight: 500;
      padding: 10px 8px;
      border-radius: 8px;
      background: transparent;
      border: 0;
      cursor: pointer;
      box-sizing: border-box;
    }
    .mobile-drawer a:hover,
    .mobile-drawer .drawer-btn:hover { background: rgba(255, 255, 255, 0.1); color: #EBD399; }
    .mobile-drawer .drawer-search {
      width: 100%;
      padding: 9px 12px;
      border-radius: 8px;
      border: 1px solid rgba(250, 248, 245, 0.35);
      background: rgba(255, 255, 255, 0.14);
      color: #FAF8F5;
      font-size: 14px;
      outline: none;
      box-sizing: border-box;
      margin: 2px 0;
    }
    .mobile-drawer .drawer-search::placeholder { color: rgba(250, 248, 245, 0.72); }

    @media (max-width: 1024px) {
      .desktop-nav { display: none; }
      .menu-toggle { display: inline-flex; align-items: center; justify-content: center; }
      .menu-inner { padding: 10px 14px; gap: 8px; }
      .brand-text { display: none; }
      .header-right { flex: 1; min-width: 0; justify-content: flex-end; gap: 6px; }
      .nav-search { flex: 1 1 auto; width: auto; min-width: 90px; }
      .nav-search input { padding: 7px 9px; font-size: 12.5px; }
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
          <a href="ebooks.html">Sách điện tử</a>
          <a href="reviews.html">Tóm tắt sách</a>
          <a href="news.html">Bản tin</a>
          <a href="https://bennghebooks.com" target="_blank" rel="noopener">Bến Nghé Books</a>
        </nav>

        <div class="header-right">
          <div class="nav-search">
            <input type="search" id="menu-search" placeholder="Tìm sách..." autocomplete="off" />
            <div class="search-dropdown" id="search-dropdown"></div>
          </div>
          <button type="button" class="login-btn" id="login-btn">Đăng nhập</button>
          <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Mở menu">&#9776;</button>
        </div>
      </div>

      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Menu di động">
        <a href="ebooks.html">Sách điện tử</a>
        <a href="reviews.html">Tóm tắt sách</a>
        <a href="news.html">Bản tin</a>
        <a href="https://bennghebooks.com" target="_blank" rel="noopener">Bến Nghé Books</a>
        <input type="search" class="drawer-search" id="drawer-search" placeholder="Tìm kiếm..." autocomplete="off" />
        <button type="button" class="drawer-btn" id="drawer-login-btn">Đăng nhập</button>
      </nav>
    </header>
  `;

  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  toggle.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  const loginBackdrop = document.getElementById("login-backdrop");
  const openLogin = () => {
    drawer.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    if (loginBackdrop) loginBackdrop.classList.add("open");
  };
  document.getElementById("login-btn")?.addEventListener("click", openLogin);
  document.getElementById("drawer-login-btn")?.addEventListener("click", openLogin);

  const logoBtn = document.getElementById("logo-btn");
  const popupBackdrop = document.getElementById("popup-backdrop");
  if (logoBtn && popupBackdrop) {
    logoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      popupBackdrop.classList.add("open");
    });
  }

  const searchInput = document.getElementById("menu-search");
  const drawerSearch = document.getElementById("drawer-search");
  const searchDropdown = document.getElementById("search-dropdown");
  const stripVN = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

  function runSearch(query) {
    const books = window.BOOKS || [];
    const q = query.trim();
    if (!q || !books.length) { searchDropdown.classList.remove("open"); return; }
    const qNorm = stripVN(q);
    const matches = books.filter((b) => stripVN(`${b.title} ${b.author}`).includes(qNorm)).slice(0, 8);
    searchDropdown.innerHTML = matches.length
      ? matches.map((b) => `<div class="search-item" data-id="${b.id}"><strong>${b.title}</strong><br><span style="color:#5C6B82">${b.author}</span></div>`).join("")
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
  }

  searchInput?.addEventListener("input", () => runSearch(searchInput.value));
  drawerSearch?.addEventListener("input", () => {
    searchInput.value = drawerSearch.value;
    runSearch(drawerSearch.value);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search") && !e.target.closest("#drawer-search")) {
      searchDropdown.classList.remove("open");
    }
  });
})();
