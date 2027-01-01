import { FiCode, FiCpu, FiMonitor } from "react-icons/fi";
import { SiFacebook, SiGithub, SiInstagram } from "react-icons/si";
import cv from "../assets/NguyenLamTruong-CV.pdf";
import culao from "../assets/projects/culao.webp";
import events from "../assets/projects/events.webp";
import games from "../assets/projects/games.webp";
import konnit from "../assets/projects/konnit.webp";
import myt from "../assets/projects/myt.webp";
import myu from "../assets/projects/myu.webp";

// Chuỗi cần dịch viết dạng { vi, en }; chuỗi dùng chung cho cả hai ngôn ngữ viết thẳng.

export const profile = {
  name: { vi: "Nguyễn Lam Trường", en: "Nguyen Lam Truong" },
  email: "truong310100@gmail.com",
  github: "https://github.com/truong310100",
  socials: [
    { name: "GitHub", icon: SiGithub, link: "https://github.com/truong310100" },
    { name: "Facebook", icon: SiFacebook, color: "#0866FF", link: "https://www.facebook.com/Nguyenlamtruong/" },
    { name: "Instagram", icon: SiInstagram, color: "#E4405F", link: "https://www.instagram.com/nltruong3101/" },
  ],
  cv,
};

export const experience = [
  {
    icon: FiCpu,
    role: { vi: "Trưởng phòng", en: "Head of Department" },
    department: { vi: "Ban AI và Dữ liệu", en: "AI and Data Department" },
    time: { vi: "11/2026 đến nay", en: "Nov 2026 to now" },
    summary: {
      vi: "Xây nền tảng AI và dữ liệu của tập đoàn: gom dữ liệu từ nhiều hệ thống, báo cáo, phân quyền và kết nối trợ lý AI.",
      en: "Building the group's AI and data platform: gathering data from many systems, reporting, permissions and AI assistants.",
    },
  },
  {
    icon: FiCode,
    role: { vi: "Chuyên viên", en: "Specialist" },
    department: { vi: "Ban Phát triển phần mềm", en: "Software Development Department" },
    time: { vi: "2025 – 09/2026", en: "2025 – Sep 2026" },
    summary: {
      vi: "Phát triển sàn thương mại điện tử myU, CRM, hệ thống email và hệ thống sự kiện, đồng thời quản lý máy chủ và triển khai.",
      en: "Developed the myU marketplace, the CRM, and the email and event platforms, and managed servers and deployments.",
    },
  },
  {
    icon: FiMonitor,
    role: { vi: "Nhân viên", en: "Staff" },
    department: { vi: "Ban Chuyển đổi số", en: "Digital Transformation Department" },
    time: "2023 – 2024",
    summary: {
      vi: "Xây công cụ cho trường đại học và tập đoàn: form xét tuyển, đăng ký sự kiện, check-in bằng mã vạch và bình chọn.",
      en: "Built tools for the university and the group: admission forms, event registration, barcode check-in and voting.",
    },
  },
];

const companyProjects = [
  {
    title: "myU",
    time: "2025 – 2026",
    link: "https://myu.vn",
    image: myu,
    description: {
      vi: "Sàn thương mại điện tử của tập đoàn HungHau. Mình nhận một hệ thống cơ bản, phát triển thành chợ nhiều gian hàng và quản lý từ code, cơ sở dữ liệu đến máy chủ. Sau đó mình bàn giao dần cho đội để chuyển sang mảng AI và dữ liệu.",
      en: "HungHau group's e-commerce platform. I took a basic system, grew it into a multi-vendor marketplace and ran everything from code and database to servers. I then handed it over to the team as I moved into AI and data.",
    },
    contributions: [
      { vi: "Phát triển chính, với khoảng 90% commit của trang mua sắm, trang quản trị và bán hàng tại quầy", en: "Main developer, with about 90% of commits on the storefront, admin and point of sale" },
      { vi: "Thanh toán qua ZaloPay và mã QR Sacombank, từ tạo giao dịch đến nhận kết quả từ ngân hàng", en: "ZaloPay and Sacombank QR payments, from creating the transaction to handling the bank's callback" },
      { vi: "Tính phí và tạo vận đơn GHN, Viettel Post cho đơn hàng từ nhiều gian hàng", en: "GHN and Viettel Post rates and shipments for orders spanning several shops" },
      { vi: "Phần mềm bán hàng tại quầy, làm từ dòng code đầu tiên", en: "The point of sale, built from the first line of code" },
      { vi: "Thu học phí, xét học bổng, ví điểm thưởng, voucher và nạp game", en: "Tuition payment, scholarships, reward wallet, vouchers and game top-ups" },
      { vi: "Quản lý máy chủ, chạy dịch vụ bằng PM2, giám sát bằng Prometheus và Grafana", en: "Managed the servers, with PM2 running the services and Prometheus and Grafana monitoring them" },
    ],
    tech: ["Node.js", "React", "MySQL", "Redis", "Elasticsearch", "PM2", "Grafana"],
  },
  {
    title: { vi: "Nền tảng AI và dữ liệu", en: "AI and data platform" },
    shortTitle: { vi: "AI và dữ liệu", en: "AI and data" },
    time: { vi: "2026 đến nay", en: "2026 to now" },
    description: {
      vi: "Cổng dữ liệu nội bộ của tập đoàn: gom dữ liệu từ nhiều hệ thống, dựng báo cáo và cho AI truy vấn.",
      en: "The group's internal data portal: it gathers data from many systems, builds reports and lets AI query them.",
    },
    contributions: [
      { vi: "Phát triển chính phần backend bằng Go", en: "Main developer of the Go backend" },
      { vi: "Dashboard tự dựng với hơn 40 loại biểu đồ", en: "Self-service dashboards with more than 40 chart types" },
      { vi: "Engine chạy quy trình theo lịch và webhook để nạp dữ liệu", en: "A workflow engine that loads data on schedules and webhooks" },
      { vi: "Phân quyền dữ liệu theo dự án và cây tổ chức", en: "Data permissions by project and organization tree" },
      { vi: "Kết nối trợ lý AI qua máy chủ MCP", en: "AI assistant access through an MCP server" },
    ],
    tech: ["Go", "Next.js", "SQL Server", "Redis", "MCP"],
  },
  {
    title: { vi: "CRM chăm sóc khách hàng", en: "Customer care CRM" },
    shortTitle: { vi: "CRM", en: "CRM" },
    time: { vi: "2025 đến nay", en: "2025 to now" },
    description: {
      vi: "Hệ thống nội bộ của tập đoàn để quản lý khách hàng, cơ hội bán hàng và yêu cầu hỗ trợ trên nhiều kênh.",
      en: "The group's internal system for customers, sales opportunities and support requests across several channels.",
    },
    contributions: [
      { vi: "Phát triển chính, với hơn 95% commit", en: "Main developer, with more than 95% of commits" },
      { vi: "Hàng đợi tiếp nhận yêu cầu hỗ trợ, cập nhật theo thời gian thực", en: "Support ticket queue with real-time updates" },
      { vi: "Gọi điện qua tổng đài, chat, email và tin nhắn Zalo ngay trong CRM", en: "Phone calls, chat, email and Zalo messages inside the CRM" },
      { vi: "Tự động hóa quy trình bằng sơ đồ kéo thả", en: "Workflow automation on a drag-and-drop canvas" },
      { vi: "Phân quyền theo vai trò và báo cáo tùy chỉnh", en: "Role-based permissions and custom reports" },
      { vi: "Triển khai bằng Docker Swarm và GitLab CI", en: "Deployment with Docker Swarm and GitLab CI" },
    ],
    tech: ["Node.js", "React", "SQL Server", "Redis", "BullMQ", "Docker Swarm"],
  },
  {
    title: { vi: "Hệ thống gửi email hàng loạt", en: "Bulk email platform" },
    shortTitle: { vi: "Email hàng loạt", en: "Bulk email" },
    time: "2025 – 2026",
    description: {
      vi: "Hệ thống nội bộ để các đơn vị soạn mẫu, gửi email theo danh sách và theo dõi kết quả, kết nối với CRM.",
      en: "An internal system for units to design templates, email their lists and track results, connected to the CRM.",
    },
    contributions: [
      { vi: "Phát triển toàn bộ giao diện và backend", en: "Built the whole interface and backend" },
      { vi: "Gửi theo lô và hẹn giờ, có thể tạm dừng rồi gửi tiếp", en: "Batched and scheduled sending that can be paused and resumed" },
      { vi: "Dịch vụ Go nhận kết quả gửi từ SendGrid để làm báo cáo", en: "A Go service that receives SendGrid delivery events for reporting" },
      { vi: "Phân quyền theo vai trò và dự án", en: "Permissions by role and project" },
    ],
    tech: ["Node.js", "React", "MySQL", "Go", "SendGrid"],
  },
  {
    title: { vi: "Hệ thống sự kiện cho trường đại học", en: "University event platform" },
    shortTitle: { vi: "Sự kiện", en: "Events" },
    time: "2025 – 2026",
    image: events,
    description: {
      vi: "Sinh viên đăng ký, nhận vé điện tử và check-in bằng mã QR cho mọi sự kiện của trường.",
      en: "Students register, get e-tickets and check in by QR code for every university event.",
    },
    contributions: [
      { vi: "Giữ chỗ bằng Redis để không vượt số lượng khi nhiều người đăng ký cùng lúc", en: "Reserved seats in Redis so events never overbook during sign-up rushes" },
      { vi: "Gửi email qua hàng đợi, không làm chậm lúc đăng ký", en: "Queued emails so they never slow down registration" },
      { vi: "Trình tạo form đăng ký, đánh giá và khảo sát cho từng sự kiện", en: "Built a form builder for registration, feedback and surveys at each event" },
      { vi: "Trình thiết kế vé kéo thả và máy quét check-in", en: "Built a drag-and-drop ticket designer and check-in scanner" },
      { vi: "Dựng hạ tầng Docker Swarm, Nginx và GitLab CI, tự quay về bản cũ khi cập nhật lỗi", en: "Set up Docker Swarm, Nginx and GitLab CI, with automatic rollback when an update fails" },
    ],
    tech: ["Next.js", "TypeScript", "Redis", "BullMQ", "Docker Swarm", "Nginx"],
  },
];

const personalProjects = [
  {
    title: "Konnit",
    time: "2026",
    link: "https://konnit.com/",
    image: konnit,
    description: {
      vi: "Nền tảng thể thao và hoạt động cho trẻ em Việt Nam.",
      en: "A sports and activities platform for children in Vietnam.",
    },
    scope: { vi: "Toàn bộ", en: "Everything" },
    tech: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Docker", "Nginx"],
  },
  {
    title: { vi: "Cù Lao Thới Sơn", en: "Thoi Son Island" },
    time: "2025 – 2026",
    link: "https://dulichthoison.vn/",
    image: culao,
    description: {
      vi: "Website đặt tour du lịch sinh thái, mình làm trọn từ giao diện đến trang quản trị.",
      en: "An eco-tour booking site that I built end to end, from the interface to the admin.",
    },
    scope: { vi: "Toàn bộ", en: "Everything" },
    tech: ["Next.js", "TypeScript", "MySQL", "PM2", "Nginx"],
  },
  {
    title: "myt.vn",
    time: "2026",
    link: "https://myt.vn",
    image: myt,
    description: {
      vi: "Hơn 100 công cụ online miễn phí cho mã QR, PDF, ảnh và văn bản. Đây là sản phẩm riêng của mình.",
      en: "More than 100 free online tools for QR codes, PDFs, images and text. This is my own product.",
    },
    scope: { vi: "Toàn bộ", en: "Everything" },
    tech: ["Next.js", "TypeScript", "Go", "Docker", "Caddy", "Cloudflare"],
  },
  {
    title: "MYT Games",
    time: { vi: "2026 đến nay", en: "2026 to now" },
    link: "https://games-myt.pages.dev/",
    image: games,
    description: {
      vi: "Bộ 10 game do mình làm, chơi miễn phí ngay trên trình duyệt: từ đối kháng, MOBA, bắn súng, đua xe đến giải đố.",
      en: "Ten games I made, free to play in the browser: fighting, MOBA, shooting, racing, puzzles and more.",
    },
    scope: { vi: "Toàn bộ", en: "Everything" },
    links: [
      { name: "Hủ Tiếu Gõ", link: "https://games-myt.pages.dev/games/hutieugo/" },
      { name: "SkyWing", link: "https://games-myt.pages.dev/games/skywing/" },
      { name: "Emberstep", link: "https://games-myt.pages.dev/games/emberstep/" },
      { name: "Smash Combat", link: "https://games-myt.pages.dev/games/smash/" },
      { name: "Tinh Mắt", link: "https://games-myt.pages.dev/games/tinhmat/" },
      { name: "Chess Combat", link: "https://games-myt.pages.dev/games/chess/" },
      { name: "Tower Combat", link: "https://games-myt.pages.dev/games/tower/" },
      { name: "Strike Combat", link: "https://games-myt.pages.dev/games/strike/" },
      { name: "Turbo Combat", link: "https://games-myt.pages.dev/games/turbo/" },
      { name: "Wing Combat", link: "https://games-myt.pages.dev/games/wing/" },
    ],
    tech: ["Godot", "Go", "TypeScript", "WebSocket", "Blender"],
  },
];

const moreCompanyWork = [
  {
    year: "2026",
    items: [
      { text: { vi: "Phần mềm quản trị nội bộ: nhân sự, chấm công, giao việc", en: "Internal management software: HR, attendance, tasks" } },
      { text: { vi: "Nền tảng microservice bằng Go cho thương mại điện tử", en: "Go microservice platform for e-commerce" } },
      { text: { vi: "Cổng thông tin nội bộ: sự kiện, bình chọn, chấm điểm", en: "Internal portal: events, voting, scoring" } },
      { text: { vi: "Không gian làm việc số trên Microsoft Teams", en: "Digital workspace inside Microsoft Teams" } },
      { text: { vi: "Chatbot AI trả lời theo tài liệu riêng (RAG)", en: "AI chatbot answering from private documents (RAG)" } },
      { text: { vi: "Đăng ký học phần bổ sung cho sinh viên", en: "Supplementary course registration for students" }, link: "https://dangkyhpbosung.vhu.edu.vn/" },
      { text: { vi: "Báo cáo thống kê từ dữ liệu tải lên", en: "Statistics reports from uploaded data" }, link: "https://baocao.myu.vn/" },
    ],
  },
  {
    year: "2025",
    items: [
      { text: { vi: "Ticket myU, quản lý thư mời và check-in sự kiện", en: "Ticket myU, event invitations and check-in" }, link: "https://ticket.myu.vn/" },
      { text: { vi: "QR myU, tạo mã QR và liên kết rút gọn", en: "QR myU, QR codes and short links" }, link: "https://qr.myu.vn/" },
      { text: { vi: "Tạo ảnh đại diện theo sự kiện", en: "Event avatar maker" }, link: "https://avatar.hunghau.org/" },
      { text: { vi: "Phân tích tương tác Facebook của người dùng nội bộ", en: "Facebook engagement analytics for internal users" }, link: "https://social.myu.vn/" },
      { text: { vi: "Tra cứu văn bản hành chính đã ban hành", en: "Lookup for issued administrative documents" } },
      { text: { vi: "Tạo chữ ký email theo mẫu của từng đơn vị", en: "Email signatures from each unit's template" } },
      { text: { vi: "Ngày hội sinh viên: đăng ký, chia đội và bảng điểm", en: "Student festival: sign-up, teams and scoreboard" } },
    ],
  },
  {
    year: "2024",
    items: [
      { text: { vi: "Nâng cấp website các đơn vị giáo dục thuộc HungHau", en: "Website upgrades for HungHau education institutions" }, link: "https://aulachue.edu.vn/" },
      { text: { vi: "Chấm điểm teambuilding HungHau Holdings", en: "Scoring for the HungHau Holdings teambuilding" }, link: "https://sukien.myu.vn/" },
      { text: { vi: "Tích hợp chatbot AI cho Trường Đại học Văn Hiến", en: "AI chatbot integration for Van Hien University" }, link: "https://www.bizchat.vn/" },
      { text: { vi: "Triển khai tổng đài Bizfly CRM, kết nối fanpage Facebook", en: "Bizfly CRM call center rollout with Facebook fanpages" }, link: "https://www.bizflycrm.vn/" },
      { text: { vi: "Đăng ký sự kiện Vivu và check-in bằng mã vạch", en: "Vivu event registration with barcode check-in" } },
      { text: { vi: "Việc tử tế: trang đăng, thích và chia sẻ bài viết", en: "Viec Tu Te: posting, liking and sharing stories" } },
      { text: { vi: "Bình chọn và kiểm duyệt bài dự thi tiệc cuối năm", en: "Voting and moderation for the year-end party contest" } },
      { text: { vi: "Check-in khai giảng và teambuilding bằng mã vạch", en: "Barcode check-in for opening day and teambuilding" } },
      { text: { vi: "Trang sự kiện Festival Piano", en: "Piano Festival event site" } },
      { text: { vi: "Xử lý nhập học cho trung tâm tư vấn tuyển sinh", en: "Enrollment processing for the admissions center" }, link: "https://xulynhaphoc.vhu.edu.vn/" },
      { text: { vi: "Hướng nghiệp cho học sinh THPT", en: "Career orientation for high school students" }, link: "https://huongnghiep.h.edu.vn/" },
      { text: { vi: "Công cụ tự động mở camera phòng giám sát theo giờ", en: "Timed automation for surveillance room cameras" } },
      { text: { vi: "Công cụ tự động cài đặt phần mềm cho bộ phận IT", en: "Automated software setup for IT support" } },
    ],
  },
  {
    year: "2023",
    items: [
      { text: { vi: "Form xét tuyển tùy chỉnh theo từng đơn vị", en: "Admission forms tailored to each institution" } },
      { text: { vi: "Quét mã vạch check-in thí sinh", en: "Barcode check-in for candidates" }, link: "https://quetmavach.vhu.edu.vn/" },
      { text: { vi: "Khảo sát sinh viên về đăng ký học phần", en: "Student survey on course registration" } },
      { text: { vi: "Trang sự kiện Xuân gắn kết, Tết đoàn viên", en: "Spring union event landing page" } },
    ],
  },
];

const morePersonalWork = [
  {
    year: "2026",
    items: [
      { text: { vi: "Dạo khuôn viên Đại học Văn Hiến bằng 3D", en: "3D walk through the Van Hien University campus" } },
      { text: { vi: "skill_logs, bài tập ghi log và phục hồi dữ liệu", en: "skill_logs, a study project on logging and recovery" }, link: "https://github.com/truong310100/skill_logs" },
    ],
  },
];

export const projectGroups = [
  { id: "company", featured: companyProjects, more: moreCompanyWork },
  { id: "personal", featured: personalProjects, more: morePersonalWork },
];

export const skills = [
  { group: "backend", items: ["Node.js", "Express", "Koa", "Sequelize", "Go", "Python", "FastAPI"] },
  { group: "delivery", items: ["Docker", "Docker Swarm", "PM2", "Nginx", "Caddy", "Let's Encrypt SSL", "Cloudflare", "GitLab CI", "GitHub Actions", "AWS", "Prometheus", "Grafana"] },
  { group: "data", items: ["MySQL", "PostgreSQL", "SQL Server", "MongoDB", "Redis", "Elasticsearch"] },
  { group: "frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Material UI"] },
  { group: "payments", items: ["VNPAY", "MoMo", "ZaloPay", "Sacombank QR"] },
  { group: "shipping", items: ["GHN", "Viettel Post", "Grab Express"] },
];

export const education = [
  {
    title: { vi: "Cử nhân Công nghệ thông tin", en: "Bachelor of Information Technology" },
    place: { vi: "Trường Đại học Văn Hiến", en: "Van Hien University" },
    time: "2018 – 2022",
  },
  {
    title: { vi: "Văn bằng 2 Ngôn ngữ Anh", en: "Second degree in English Language" },
    place: { vi: "Trường Đại học Cửu Long", en: "Cuu Long University" },
    time: { vi: "2024 đến nay", en: "2024 to now" },
  },
  {
    title: { vi: "Chứng chỉ Nghiệp vụ sư phạm", en: "Pedagogical certification" },
    place: { vi: "Trường Đại học Sư phạm Hà Nội 2", en: "Hanoi National University of Education 2" },
    time: "2024 – 2025",
  },
  {
    title: { vi: "Khóa lập trình MEAN Stack", en: "MEAN Stack developer program" },
    place: { vi: "Trung tâm đào tạo Khoa Phạm", en: "Khoa Pham Training Center" },
    time: "2023",
  },
  {
    title: { vi: "Top 10 cá nhân tiêu biểu", en: "Top 10 outstanding individuals" },
    place: "HungHau Holdings",
    time: "2024",
    isAward: true,
  },
  {
    title: { vi: "Cá nhân tiên tiến của năm", en: "Advanced Individual of the Year" },
    place: "HungHau Holdings",
    time: "2025",
    isAward: true,
  },
];
