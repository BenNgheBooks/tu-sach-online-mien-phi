(() => {
  const FOOTER_CSS = `
    .site-footer {
      background: linear-gradient(180deg, #1B4686 0%, #133363 100%);
      color: #FAF8F5;
      border-top: 3px solid #EBD399;
      margin-top: 32px;
    }
    .footer-inner {
      max-width: 1320px;
      margin: 0 auto;
      padding: 44px 32px 36px;
      display: grid;
      grid-template-columns: 310px repeat(4, minmax(0, 1fr));
      gap: 32px 28px;
      align-items: start;
    }
    .footer-brand-logo {
      font-size: 28px;
      font-weight: 900;
      letter-spacing: 0.5px;
      color: #FAF8F5;
      line-height: 1.05;
      margin: 0 0 8px;
    }
    .footer-brand-logo span { color: #EBD399; }
    .footer-company { margin: 0 0 14px; font-size: 13px; color: rgba(250, 248, 245, 0.86); }
    .footer-contacts {
      display: flex;
      flex-wrap: wrap;
      gap: 14px 18px;
      font-size: 13px;
      color: #FAF8F5;
      margin-bottom: 20px;
    }
    .footer-contacts a { color: #FAF8F5; text-decoration: none; }
    .footer-contacts a:hover { color: #EBD399; text-decoration: underline; }
    .footer-app-row { display: flex; align-items: center; gap: 16px; }
    .footer-qr-frame {
      position: relative;
      width: 112px;
      height: 112px;
      padding: 8px;
      background: #FFFFFF;
      flex-shrink: 0;
    }
    .footer-qr-frame::before,
    .footer-qr-frame::after,
    .footer-qr-corners::before,
    .footer-qr-corners::after {
      content: "";
      position: absolute;
      width: 16px;
      height: 16px;
      border-color: #EBD399;
      border-style: solid;
      pointer-events: none;
    }
    .footer-qr-frame::before { top: -4px; left: -4px; border-width: 3px 0 0 3px; }
    .footer-qr-frame::after { top: -4px; right: -4px; border-width: 3px 3px 0 0; }
    .footer-qr-corners::before { bottom: -4px; left: -4px; border-width: 0 0 3px 3px; }
    .footer-qr-corners::after { bottom: -4px; right: -4px; border-width: 0 3px 3px 0; }
    .footer-qr-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .footer-qr-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: 11px;
      font-weight: 700;
      color: #133363;
      background: repeating-conic-gradient(#133363 0% 25%, #FFFFFF 0% 50%) 50% / 14px 14px;
    }
    .footer-qr-placeholder span {
      background: rgba(255, 255, 255, 0.94);
      padding: 3px 6px;
      border-radius: 4px;
    }
    .footer-stores { display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .store-badge {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 7px;
      border: 1px solid rgba(250, 248, 245, 0.35);
      background: rgba(13, 35, 68, 0.72);
      color: #FAF8F5;
      text-decoration: none;
    }
    .store-badge:hover { border-color: #EBD399; background: rgba(13, 35, 68, 0.95); }
    .store-badge-sub { font-size: 9px; text-transform: uppercase; letter-spacing: 0.4px; color: rgba(250, 248, 245, 0.78); line-height: 1.1; }
    .store-badge-name { font-size: 14px; font-weight: 700; line-height: 1.2; }
    .footer-col-title { margin: 0 0 14px; font-size: 14px; font-weight: 700; color: #EBD399; }
    .footer-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
    .footer-links a, .footer-link-btn {
      color: rgba(250, 248, 245, 0.86);
      text-decoration: none;
      font-size: 13px;
      line-height: 1.45;
      background: transparent;
      border: 0;
      padding: 0;
      cursor: pointer;
      text-align: left;
    }
    .footer-links a:hover, .footer-link-btn:hover { color: #EBD399; text-decoration: underline; }
    .footer-bottom {
      max-width: 1320px;
      margin: 0 auto;
      padding: 16px 32px 26px;
      border-top: 1px solid rgba(250, 248, 245, 0.18);
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      font-size: 12px;
      color: rgba(250, 248, 245, 0.72);
    }
    @media (max-width: 1120px) {
      .footer-inner { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .footer-brand-col { grid-column: 1 / -1; }
    }
    @media (max-width: 640px) {
      .footer-inner { grid-template-columns: 1fr; padding: 32px 16px 24px; }
      .footer-bottom { padding: 14px 16px 22px; }
    }
  `;

  const FOOTER_HTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand-col">
          <div class="footer-brand-logo">BẾN NGHÉ <span>BOOKS</span></div>
          <p class="footer-company">Tủ sách tuyển chọn &amp; cộng đồng đọc Bến Nghé Books</p>
          <div class="footer-contacts">
            <a href="tel:0877736289">☎ 0877736289</a>
            <a href="mailto:support@bennghebooks.com">✉ support@bennghebooks.com</a>
          </div>
          <div class="footer-app-row">
            <div class="footer-qr-frame">
              <span class="footer-qr-corners" aria-hidden="true"></span>
              <img src="assets/qr-app.png" alt="QR tải ứng dụng Bến Nghé Books" onerror="this.remove()" />
              <div class="footer-qr-placeholder"><span>QR APP</span></div>
            </div>
            <div class="footer-stores">
              <a class="store-badge" href="https://bennghebooks.com" target="_blank" rel="noopener">
                <span></span>
                <div>
                  <div class="store-badge-sub">Download on the</div>
                  <div class="store-badge-name">App Store</div>
                </div>
              </a>
              <a class="store-badge" href="https://bennghebooks.com" target="_blank" rel="noopener">
                <span>▶</span>
                <div>
                  <div class="store-badge-sub">Get it on</div>
                  <div class="store-badge-name">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div>
          <h3 class="footer-col-title">Về chúng tôi</h3>
          <ul class="footer-links">
            <li><a href="index.html">Trang chủ</a></li>
            <li><a href="category.html?group=doc-nhieu">Cơ cấu tủ sách</a></li>
            <li><a href="ebooks.html">Sách điện tử</a></li>
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Cửa hàng Bến Nghé Books</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-col-title">Thông tin hữu ích</h3>
          <ul class="footer-links">
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Thỏa thuận sử dụng dịch vụ</a></li>
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Quyền lợi độc giả</a></li>
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Quy định riêng tư</a></li>
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Câu hỏi thường gặp</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-col-title">Hỗ trợ khách hàng</h3>
          <ul class="footer-links">
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Chính sách đổi trả</a></li>
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Chính sách thanh toán</a></li>
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Giải quyết khiếu nại</a></li>
            <li><a href="https://bennghebooks.com" target="_blank" rel="noopener">Chính sách bảo mật thông tin</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-col-title">Tin tức</h3>
          <ul class="footer-links">
            <li><a href="news.html">Bản tin nổi bật</a></li>
            <li><a href="reviews.html">Tóm tắt sách</a></li>
            <li><a href="category.html?group=de-xuat">Lịch phát hành</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Bến Nghé Books. Bảo lưu mọi quyền.</span>
        <span>Đồng bộ toàn hệ thống</span>
      </div>
    </footer>
  `;

  if (document.querySelector("footer.site-footer")) return;
  const style = document.createElement("style");
  style.textContent = FOOTER_CSS;
  document.head.appendChild(style);

  const mount = document.getElementById("footer-root");
  if (mount) {
    mount.outerHTML = FOOTER_HTML;
  } else {
    document.body.insertAdjacentHTML("beforeend", FOOTER_HTML);
  }
})();
