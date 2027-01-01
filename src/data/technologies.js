import { FaAws, FaMicrosoft } from "react-icons/fa6";
import {
  SiBlender, SiCaddy, SiCloudflare, SiDocker, SiElasticsearch, SiExpress, SiFastapi, SiGithubactions, SiGitlab, SiGo,
  SiGodotengine, SiGrab, SiGrafana, SiKoa, SiLetsencrypt, SiMongodb, SiMui, SiMysql, SiNextdotjs, SiNginx, SiNodedotjs,
  SiPm2, SiPostgresql, SiPrometheus, SiPython, SiReact, SiRedis, SiSequelize, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import ghn from "../assets/brands/ghn.webp";
import momo from "../assets/brands/momo.webp";
import sacombank from "../assets/brands/sacombank.webp";
import sendgrid from "../assets/brands/sendgrid.svg";
import viettel from "../assets/brands/viettel.webp";
import vnpay from "../assets/brands/vnpay.webp";
import zalopay from "../assets/brands/zalopay.webp";

/**
 * Icon (hoặc ảnh logo) và màu thương hiệu theo tên công nghệ. Không có color: logo gốc màu đen hoặc quá tối,
 * nên dùng màu chữ để rõ trên cả hai nền. Tên không có ở đây thì chỉ hiện chữ.
 */
const technologies = {
  AWS: { icon: FaAws, color: "#FF9900" },
  Blender: { icon: SiBlender, color: "#E87D0D" },
  Caddy: { icon: SiCaddy, color: "#1F88C0" },
  Cloudflare: { icon: SiCloudflare, color: "#F38020" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  "Docker Swarm": { icon: SiDocker, color: "#2496ED" },
  Elasticsearch: { icon: SiElasticsearch, color: "#00A9A0" },
  Express: { icon: SiExpress },
  FastAPI: { icon: SiFastapi, color: "#009688" },
  GHN: { logo: ghn },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  "GitLab CI": { icon: SiGitlab, color: "#FC6D26" },
  Go: { icon: SiGo, color: "#00ADD8" },
  Godot: { icon: SiGodotengine, color: "#478CBF" },
  "Grab Express": { icon: SiGrab, color: "#00B14F" },
  Grafana: { icon: SiGrafana, color: "#F46800" },
  Koa: { icon: SiKoa },
  "Let's Encrypt SSL": { icon: SiLetsencrypt },
  "Material UI": { icon: SiMui, color: "#007FFF" },
  MoMo: { logo: momo },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  "Next.js": { icon: SiNextdotjs },
  Nginx: { icon: SiNginx, color: "#009639" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  PM2: { icon: SiPm2 },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Prometheus: { icon: SiPrometheus, color: "#E6522C" },
  Python: { icon: SiPython, color: "#3776AB" },
  React: { icon: SiReact, color: "#149ECA" },
  Redis: { icon: SiRedis, color: "#FF4438" },
  SendGrid: { logo: sendgrid },
  "Sacombank QR": { logo: sacombank },
  Sequelize: { icon: SiSequelize, color: "#52B0E7" },
  "SQL Server": { icon: FaMicrosoft, color: "#0078D4" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Viettel Post": { logo: viettel },
  VNPAY: { logo: vnpay },
  ZaloPay: { logo: zalopay },
};

export default technologies;
