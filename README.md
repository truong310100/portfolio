# Portfolio

Trang giới thiệu cá nhân của Nguyễn Lam Trường: https://truong310100.github.io/portfolio/

React, Vite, Tailwind CSS, song ngữ Việt (`/portfolio/`) và Anh (`/portfolio/en/`), có nền sáng và tối.

```bash
npm ci
npm start            # chạy thử trên máy
npm test
npm run lint
npm run templates    # xuất lại CV và ảnh chia sẻ từ thư mục templates/ (cần Google Chrome)
npm run deploy       # kiểm tra, build và đăng lên GitHub Pages
```

Nội dung dự án, kỹ năng và học vấn nằm ở `src/data/portfolio.js`. Chữ trên giao diện nằm ở `src/i18n/`.

Khi build, `scripts/prerender.mjs` ghi sẵn nội dung vào HTML và tạo `sitemap.xml`, `llms.txt` từ cùng dữ liệu đó.
