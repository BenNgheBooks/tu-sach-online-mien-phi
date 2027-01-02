(function () {
  const USER_KEY = "bn_demo_user";
  const COMMENTS_KEY = "bn_inline_comments";
  const NOTI_SEEN_KEY = "bn_noti_seen_ids";

  function getUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); }
    catch { return null; }
  }

  function getComments() {
    try { return JSON.parse(localStorage.getItem(COMMENTS_KEY) || "[]"); }
    catch { return []; }
  }

  function getSeenIds() {
    try { return JSON.parse(localStorage.getItem(NOTI_SEEN_KEY) || "[]"); }
    catch { return []; }
  }

  function injectStyles() {
    if (document.getElementById("bn-user-menu-styles")) return;
    const style = document.createElement("style");
    style.id = "bn-user-menu-styles";
    style.textContent = `
      .bn-auth-cluster { position: relative; display: inline-flex; align-items: center; gap: 10px; }
      .bn-icon-circle {
        position: relative; width: 40px; height: 40px; border-radius: 999px;
        border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.1);
        color: #FFFFFF; font-size: 18px; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .bn-icon-circle:hover { background: rgba(255,255,255,0.2); }
      .bn-noti-dot {
        position: absolute; top: 6px; right: 7px; width: 9px; height: 9px;
        border-radius: 999px; background: #EF4444; border: 2px solid #133363;
      }
      .bn-avatar-pill {
        display: inline-flex; align-items: center; gap: 6px; padding: 3px 8px 3px 3px;
        border-radius: 999px; border: 1px solid rgba(235,211,153,0.65);
        background: rgba(255,255,255,0.1); color: #FFFFFF;
      }
      .bn-avatar-btn {
        width: 34px; height: 34px; border-radius: 999px; border: 0;
        background: linear-gradient(135deg, #34D399, #1B4686); color: #FFFFFF;
        font-weight: 800; font-size: 14px; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .bn-caret-btn {
        width: 24px; height: 28px; border: 0; background: transparent;
        color: #FFFFFF; font-size: 13px; cursor: pointer; border-radius: 6px;
      }
      .bn-caret-btn:hover { background: rgba(255,255,255,0.15); }

      .bn-popover {
        position: absolute; top: calc(100% + 10px); right: 0; z-index: 120;
        width: 290px; background: #14181F; color: #F8FAFC;
        border: 1px solid rgba(255,255,255,0.14); border-radius: 16px;
        padding: 12px; box-shadow: 0 20px 45px rgba(0,0,0,0.42); display: none;
      }
      .bn-popover.open { display: block; }
      .bn-pop-header {
        display: flex; align-items: center; gap: 10px;
        padding: 8px 10px 12px; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 6px;
      }
      .bn-pop-avatar {
        width: 40px; height: 40px; border-radius: 999px; flex-shrink: 0;
        background: linear-gradient(135deg, #34D399, #1B4686);
        display: flex; align-items: center; justify-content: center; font-weight: 800;
      }
      .bn-pop-name { font-weight: 800; font-size: 14.5px; }
      .bn-pop-sub { font-size: 12px; color: #94A3B8; }
      .bn-pop-item {
        width: 100%; border: 0; background: transparent; color: #F8FAFC;
        text-align: left; padding: 10px 12px; border-radius: 10px;
        font-size: 14px; font-weight: 600; cursor: pointer;
        display: flex; align-items: center; gap: 10px; text-decoration: none;
      }
      .bn-pop-item:hover { background: rgba(255,255,255,0.09); }
      .bn-pop-item.danger { color: #FCA5A5; border-top: 1px solid rgba(255,255,255,0.1); margin-top: 6px; border-radius: 0 0 10px 10px; }
      .bn-noti-item {
        padding: 10px; border-radius: 10px; background: rgba(255,255,255,0.05);
        margin-bottom: 8px; font-size: 12.5px; cursor: pointer; text-decoration: none; color: inherit; display: block;
      }
      .bn-noti-item:hover { background: rgba(255,255,255,0.11); }
    `;
    document.head.appendChild(style);
  }

  function renderUserMenu(containerId = "bn-user-menu-root") {
    injectStyles();
    const host = document.getElementById(containerId);
    if (!host) return;

    const user = getUser();
    if (!user) {
      host.innerHTML = `<button type="button" id="login-btn" style="padding:8px 16px;border-radius:999px;border:1px solid rgba(235,211,153,0.7);background:transparent;color:#FAF8F5;font-weight:700;cursor:pointer;">Đăng nhập</button>`;
      host.querySelector("#login-btn")?.addEventListener("click", () => {
        document.getElementById("login-backdrop")?.classList.add("open");
      });
      return;
    }

    const initial = (user.name || user.email || "U").trim().charAt(0).toUpperCase();
    const myReplies = getComments().filter((c) => c.userEmail === user.email && c.adminReply);
    const seen = new Set(getSeenIds());
    const unreadCount = myReplies.filter((r) => !seen.has(r.id)).length;

    host.innerHTML = `
      <div class="bn-auth-cluster">
        <button type="button" class="bn-icon-circle" id="bn-noti-btn" title="Thông báo">
          🔔
          ${unreadCount > 0 ? `<span class="bn-noti-dot"></span>` : ""}
        </button>

        <div class="bn-avatar-pill">
          <button type="button" class="bn-avatar-btn" id="bn-avatar-go" title="Trang quản lý cá nhân">${initial}</button>
          <button type="button" class="bn-caret-btn" id="bn-caret-toggle" aria-label="Mở menu tài khoản">▾</button>
        </div>

        <div class="bn-popover" id="bn-noti-popover">
          <div style="font-weight:800;font-size:14px;padding:4px 6px 10px;border-bottom:1px solid rgba(255,255,255,0.1);margin-bottom:8px;">
            Thông báo phản hồi (${myReplies.length})
          </div>
          ${myReplies.length
            ? myReplies.slice(0, 5).map((r) => `
              <a class="bn-noti-item" data-noti-id="${r.id}" href="${r.link || `reader.html?id=${r.bookId}&chapter=${r.chapter}`}">
                <div style="font-weight:700;color:#EBD399;">${r.bookTitle} · Chương ${r.chapter}</div>
                <div style="margin-top:3px;">Admin: ${r.adminReply}</div>
              </a>
            `).join("")
            : `<div style="font-size:12.5px;color:#94A3B8;padding:8px;">Chưa có phản hồi mới từ Admin.</div>`}
        </div>

        <div class="bn-popover" id="bn-menu-popover">
          <a class="bn-pop-header" href="account.html?tab=profile" style="text-decoration:none;color:inherit;">
            <div class="bn-pop-avatar">${initial}</div>
            <div>
              <div class="bn-pop-name">${user.name || user.email}</div>
              <div class="bn-pop-sub">Xem trang quản lý cá nhân</div>
            </div>
          </a>
          <a class="bn-pop-item" href="account.html?tab=profile">👤 Quản lý tài khoản</a>
          <a class="bn-pop-item" href="account.html?tab=library">📚 Tủ sách cá nhân</a>
          <a class="bn-pop-item" href="account.html?tab=comments">💬 Bình luận &amp; phản hồi</a>
          <a class="bn-pop-item" href="account.html?tab=support">🎧 Hỗ trợ khách hàng</a>
          <button type="button" class="bn-pop-item danger" id="bn-logout-btn">↪ Đăng xuất</button>
        </div>
      </div>
    `;

    const menuPop = host.querySelector("#bn-menu-popover");
    const notiPop = host.querySelector("#bn-noti-popover");

    host.querySelector("#bn-avatar-go")?.addEventListener("click", () => {
      window.location.href = "account.html?tab=profile";
    });

    host.querySelector("#bn-caret-toggle")?.addEventListener("click", (e) => {
      e.stopPropagation();
      notiPop.classList.remove("open");
      menuPop.classList.toggle("open");
    });

    host.querySelector("#bn-noti-btn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      menuPop.classList.remove("open");
      notiPop.classList.toggle("open");
      const allIds = myReplies.map((r) => r.id);
      localStorage.setItem(NOTI_SEEN_KEY, JSON.stringify(Array.from(new Set([...getSeenIds(), ...allIds]))));
      host.querySelector(".bn-noti-dot")?.remove();
    });

    host.querySelector("#bn-logout-btn")?.addEventListener("click", () => {
      localStorage.removeItem(USER_KEY);
      window.location.reload();
    });

    document.addEventListener("click", (e) => {
      if (!host.contains(e.target)) {
        menuPop.classList.remove("open");
        notiPop.classList.remove("open");
      }
    });
  }

  window.BNUserMenu = { render: renderUserMenu };
  document.addEventListener("DOMContentLoaded", () => renderUserMenu());
})();
