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
      max-width: 1320px; margin: 0 auto; padding: 12px 32px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
      flex-wrap: wrap;
    }
    .menu-bar .brand-link,
    .menu-bar #logo-btn {
      background: transparent !important;
      border: 0 !important;
      outline: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      color: #FAF8F5;
      font-size: 20px; font-weight: 700; cursor: pointer; text-decoration: none;
      display: inline-flex; align-items: center; gap: 10px; flex-shrink: 0;
    }
    .brand-mark {
      width: 30px; height: 30px; border-radius: 7px;
      background: #FAF8F5; color: #1B4686;
      display: inline-flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 800; flex-shrink: 0;
    }

    .menu-nav-wrap {
      display: flex; align-items: center; gap: 18px;
      margin-left: auto;
    }
    .nav-links { display: flex; align-items: center; gap: 18px; flex-wrap: nowrap; }
    .nav-links a {
      color: #FAF8F5; text-decoration: none; font-size: 14px; font-weight: 500;
      padding: 6px 2px; white-space: nowrap;
    }
    .nav-links a:hover { color: #EBD399; }

    .nav-actions {
      display: flex; align-items: center; gap: 10px; flex-shrink: 0;
    }
    .nav-search {
      position: relative; display: flex; align-items: center;
      flex: 0 0 210px; min-width: 0;
    }
    .nav-search input {
      width: 100%; min-width: 0; padding: 7px 12px; border-radius: 8px;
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
    }
    .login-btn:hover { color: #EBD399; border-color: #EBD399; }

    .menu-toggle {
      display: none; background: rgba(255, 255, 255, 0.14); color: #FAF8F5;
      border: 1px solid rgba(250, 248, 245, 0.35); border-radius: 8px;
      padding: 6px 10px; font-size: 18px; line-height: 1; cursor: pointer; flex-shrink: 0;
    }

    @media (max-width: 900px) {
      .top-banner-wrap, .top-banner, .top-banner img { height: 52px; }
      .menu-inner {
        padding: 10px 12px; gap: 8px;
        flex-wrap: nowrap;
      }
      .menu-inner.menu-open { flex-wrap: wrap; }
      .brand-text { display: none; }
      .menu-nav-wrap {
        display: flex; align-items: center; gap: 8px;
        flex: 1; min-width: 0; margin-left: 0;
      }
      .nav-actions {
        display: flex; align-items: center; gap: 6px;
        flex: 1; min-width: 0;
      }
      .nav-search {
        flex: 1 1 auto; min-width: 84px;
      }
      .nav-search input {
        padding: 7px 9px; font-size: 12.5px;
      }
      .login-btn {
        padding: 7px 9px; font-size: 12px;
      }
      .menu-toggle {
        display: inline-flex; align-items: center; justify-content: center;
      }

      .nav-links {
        display: none;
        width: 100%; flex-basis: 100%;
        flex-direction: column; align-items: stretch; gap: 4px;
        padding-top: 8px; margin-top: 6px;
        border-top: 1px solid rgba(250, 248, 245, 0.18);
      }
      .nav-links.open { display: flex; }
      .nav-links a { padding: 10px 6px; font-size: 15px; }
      .search-dropdown { left: 0; right: auto; width: calc(100vw - 24px); }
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
      <div class="menu-inner" id="menu-inner">
        <a class="brand-link" id="logo-btn" href="index.html" aria-label="Bến Nghé Books">
          <span class="brand-mark">BN</span>
          <span class="brand-text">Bến Nghé Books</span>
        </a>

        <div class="menu-nav-wrap">
          <nav class="nav-links" id="nav-links" aria-label="Điều hướng chính">
            <a href="ebooks.html">Sách điện tử</a>
            <a href="reviews.html">Tóm tắt sách</a>
            <a href="news.html">Bản tin</a>
            <a href="https://bennghebooks.com" target="_blank" rel="noopener">Bến Nghé Books</a>
          </nav>

          <div class="nav-actions">
            <div class="nav-search">
              <input type="search" id="menu-search" placeholder="Tìm sách..." autocomplete="off" />
              <div class="search-dropdown" id="search-dropdown"></div>
            </div>
            <button type="button" class="login-btn" id="login-btn">Đăng nhập</button>
          </div>
        </div>

        <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Mở menu">&#9776;</button>
      </div>
    </header>
  `;

  const menuInner = document.getElementById("menu-inner");
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuInner.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  const loginBtn = document.getElementById("login-btn");
  const loginBackdrop = document.getElementById("login-backdrop");
  if (loginBtn && loginBackdrop) {
    loginBtn.addEventListener("click", () => {
      nav.classList.remove("open");
      menuInner.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      loginBackdrop.classList.add("open");
    });
  }

  const logoBtn = document.getElementById("logo-btn");
  const popupBackdrop = document.getElementById("popup-backdrop");
  if (logoBtn && popupBackdrop) {
    logoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      popupBackdrop.classList.add("open");
    });
  }

  const searchInput = document.getElementById("menu-search");
  const searchDropdown = document.getElementById("search-dropdown");
  const stripVN = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

  searchInput.addEventListener("input", () => {
    const books = window.BOOKS || [];
    const q = searchInput.value.trim();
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
        if (!book) return;
        if (typeof window.openBookModal === "function") window.openBookModal(book);
        else if (typeof window.openDetailModal === "function") window.openDetailModal(book);
        else location.href = `book.html?id=${encodeURIComponent(book.id)}`;
      });
    });
    searchDropdown.classList.add("open");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search")) searchDropdown.classList.remove("open");
  });
})();
