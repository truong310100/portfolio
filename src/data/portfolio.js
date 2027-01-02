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
      vi: "Phụ trách xây dựng nền tảng dữ liệu, hệ thống báo cáo và trợ lý AI cho tập đoàn.",
      en: "Lead the development of the group's data platform, reporting and AI assistants.",
    },
  },
  {
    icon: FiCode,
    role: { vi: "Chuyên viên", en: "Specialist" },
    department: { vi: "Ban Phát triển phần mềm", en: "Software Development Department" },
    time: { vi: "2025 – 09/2026", en: "2025 – Sep 2026" },
    summary: {
      vi: "Phát triển sàn thương mại điện tử myU, CRM, hệ thống email và hệ thống sự kiện. Quản trị máy chủ, triển khai và giám sát.",
      en: "Developed the myU marketplace, CRM, email and event platforms. Managed servers, deployment and monitoring.",
    },
  },
  {
    icon: FiMonitor,
    role: { vi: "Nhân viên", en: "Staff" },
    department: { vi: "Ban Chuyển đổi số", en: "Digital Transformation Department" },
    time: "2023 – 2024",
    summary: {
      vi: "Phát triển ứng dụng xét tuyển, đăng ký sự kiện, check-in bằng mã vạch và bình chọn cho trường đại học và tập đoàn.",
      en: "Developed admission, event registration, barcode check-in and voting applications for the university and the group.",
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
      vi: "Sàn thương mại điện tử nhiều gian hàng của tập đoàn HungHau, phục vụ mua sắm trực tuyến, bán hàng tại quầy và thu học phí.",
      en: "HungHau group's multi-vendor e-commerce platform for online shopping, in-store sales and tuition payment.",
    },
    role: "Full-stack Developer, DevOps",
    contributions: [
      { vi: "Phát triển trang mua sắm, trang quản trị và phần mềm bán hàng tại quầy.", en: "Developed the storefront, admin and point of sale." },
      { vi: "Tích hợp thanh toán ZaloPay và mã QR Sacombank, xử lý kết quả giao dịch trả về từ ngân hàng.", en: "Integrated ZaloPay and Sacombank QR payments, including bank callbacks." },
      { vi: "Tích hợp GHN và Viettel Post để tính phí và tạo vận đơn cho đơn hàng từ nhiều gian hàng.", en: "Integrated GHN and Viettel Post to quote and create shipments for multi-vendor orders." },
      { vi: "Xây dựng chức năng thu học phí, xét học bổng, ví điểm thưởng và voucher.", en: "Built tuition payment, scholarship review, reward wallet and voucher features." },
      { vi: "Quản trị máy chủ, vận hành dịch vụ bằng PM2 và giám sát bằng Prometheus, Grafana.", en: "Administered the servers, ran services with PM2 and monitored them with Prometheus and Grafana." },
    ],
    tech: ["Node.js", "React", "MySQL", "Redis", "Elasticsearch", "PM2", "Grafana"],
  },
  {
    title: { vi: "Nền tảng AI và dữ liệu", en: "AI and data platform" },
    shortTitle: { vi: "AI và dữ liệu", en: "AI and data" },
    time: { vi: "2026 đến nay", en: "2026 to now" },
    description: {
      vi: "Nền tảng nội bộ tập trung dữ liệu từ nhiều hệ thống của tập đoàn, phục vụ báo cáo và truy vấn bằng AI.",
      en: "Internal platform that centralizes data from the group's systems for reporting and AI queries.",
    },
    role: "Backend Developer",
    contributions: [
      { vi: "Phát triển backend bằng Go cho chức năng tạo dashboard và báo cáo.", en: "Developed the Go backend for the dashboard and report builder." },
      { vi: "Xây dựng engine chạy quy trình nạp dữ liệu theo lịch và webhook.", en: "Built a workflow engine that loads data on schedules and webhooks." },
      { vi: "Thiết kế phân quyền dữ liệu theo dự án và cây tổ chức.", en: "Designed data permissions by project and organization tree." },
      { vi: "Xây dựng máy chủ MCP để trợ lý AI truy cập dữ liệu.", en: "Built an MCP server that gives AI assistants access to the data." },
    ],
    tech: ["Go", "Next.js", "SQL Server", "Redis", "MCP"],
  },
  {
    title: { vi: "CRM chăm sóc khách hàng", en: "Customer care CRM" },
    shortTitle: { vi: "CRM", en: "CRM" },
    time: { vi: "2025 đến nay", en: "2025 to now" },
    description: {
      vi: "Hệ thống nội bộ quản lý khách hàng, cơ hội bán hàng và yêu cầu hỗ trợ đa kênh.",
      en: "Internal system for managing customers, sales opportunities and multi-channel support requests.",
    },
    role: "Full-stack Developer, DevOps",
    contributions: [
      { vi: "Xây dựng hàng đợi tiếp nhận yêu cầu hỗ trợ, cập nhật theo thời gian thực.", en: "Built a support ticket queue with real-time updates." },
      { vi: "Tích hợp tổng đài, chat, email và Zalo vào CRM.", en: "Integrated phone calls, chat, email and Zalo into the CRM." },
      { vi: "Phát triển công cụ tự động hóa quy trình bằng sơ đồ kéo thả.", en: "Developed workflow automation on a drag-and-drop canvas." },
      { vi: "Thiết kế phân quyền theo vai trò và báo cáo tùy chỉnh.", en: "Designed role-based permissions and custom reports." },
      { vi: "Triển khai hệ thống bằng Docker Swarm và GitLab CI.", en: "Deployed the system with Docker Swarm and GitLab CI." },
    ],
    tech: ["Node.js", "React", "SQL Server", "Redis", "BullMQ", "Docker Swarm"],
  },
  {
    title: { vi: "Hệ thống gửi email hàng loạt", en: "Bulk email platform" },
    shortTitle: { vi: "Email hàng loạt", en: "Bulk email" },
    time: "2025 – 2026",
    description: {
      vi: "Hệ thống nội bộ để các đơn vị soạn mẫu, gửi email theo danh sách và theo dõi kết quả, kết nối với CRM.",
      en: "Internal system for designing templates, emailing lists and tracking results, connected to the CRM.",
    },
    role: "Full-stack Developer",
    contributions: [
      { vi: "Phát triển chức năng gửi theo lô và hẹn giờ, cho phép tạm dừng và gửi tiếp.", en: "Developed batched and scheduled sending with pause and resume." },
      { vi: "Xây dựng dịch vụ Go nhận trạng thái gửi từ SendGrid để làm báo cáo.", en: "Built a Go service that receives SendGrid delivery events for reporting." },
      { vi: "Thiết kế phân quyền theo vai trò và dự án.", en: "Designed permissions by role and project." },
    ],
    tech: ["Node.js", "React", "MySQL", "Go", "SendGrid"],
  },
  {
    title: { vi: "Hệ thống sự kiện cho trường đại học", en: "University event platform" },
    shortTitle: { vi: "Sự kiện", en: "Events" },
    time: "2025 – 2026",
    image: events,
    description: {
      vi: "Hệ thống đăng ký sự kiện, phát hành vé điện tử và check-in bằng mã QR cho sinh viên.",
      en: "Platform for event registration, e-tickets and QR check-in for students.",
    },
    role: "Full-stack Developer, DevOps",
    contributions: [
      { vi: "Xây dựng cơ chế giữ chỗ bằng Redis, ngăn đăng ký vượt số lượng khi nhiều người đăng ký cùng lúc.", en: "Built seat reservation in Redis to prevent overbooking under concurrent sign-ups." },
      { vi: "Xử lý gửi email qua hàng đợi BullMQ, tách khỏi luồng đăng ký.", en: "Moved email delivery to a BullMQ queue, separate from the registration flow." },
      { vi: "Phát triển trình tạo form, trình thiết kế vé kéo thả và máy quét check-in.", en: "Developed the form builder, drag-and-drop ticket designer and check-in scanner." },
      { vi: "Thiết lập Docker Swarm, Nginx và GitLab CI, tự động quay về phiên bản trước khi cập nhật lỗi.", en: "Set up Docker Swarm, Nginx and GitLab CI with automatic rollback on failed updates." },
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
    role: { vi: "Phụ trách toàn bộ", en: "End-to-end development" },
    tech: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Docker", "Nginx"],
  },
  {
    title: { vi: "Cù Lao Thới Sơn", en: "Thoi Son Island" },
    time: "2025 – 2026",
    link: "https://dulichthoison.vn/",
    image: culao,
    description: {
      vi: "Website du lịch sinh thái, hỗ trợ đặt tour, thanh toán và quản trị nội dung đa ngôn ngữ.",
      en: "An eco-tourism website with tour booking, payment and multilingual content management.",
    },
    role: { vi: "Phụ trách toàn bộ", en: "End-to-end development" },
    tech: ["Next.js", "TypeScript", "MySQL", "PM2", "Nginx"],
  },
  {
    title: "myt.vn",
    time: "2026",
    link: "https://myt.vn",
    image: myt,
    description: {
      vi: "Bộ công cụ online miễn phí cho mã QR, PDF, ảnh và văn bản.",
      en: "Free online tools for QR codes, PDFs, images and text.",
    },
    role: { vi: "Phụ trách toàn bộ", en: "End-to-end development" },
    tech: ["Next.js", "TypeScript", "Go", "Docker", "Caddy", "Cloudflare"],
  },
  {
    title: "MYT Games",
    time: { vi: "2026 đến nay", en: "2026 to now" },
    link: "https://games-myt.pages.dev/",
    image: games,
    description: {
      vi: "Bộ game chơi trên trình duyệt thuộc các thể loại đối kháng, MOBA, bắn súng, đua xe và giải đố, có chế độ nhiều người chơi.",
      en: "Browser games across fighting, MOBA, shooting, racing and puzzle genres, with multiplayer modes.",
    },
    role: { vi: "Phụ trách toàn bộ", en: "End-to-end development" },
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
