import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from "react-icons/fi";
import BorderedGrid, { CELL } from "./BorderedGrid";
import ProjectCard from "./ProjectCard";
import { useLocalized } from "../i18n/i18n";

const EDGE_TOLERANCE = 4;
const SETTLE_DELAY = 120;

/** Thẻ đang xem: thẻ cuối khi đã cuộn hết, còn lại là thẻ gần mép trái nhất. */
const findActive = (track) => {
  if (track.scrollLeft + track.clientWidth >= track.scrollWidth - EDGE_TOLERANCE) return track.children.length - 1;
  const distances = [...track.children].map((slide) => Math.abs(slide.offsetLeft - track.scrollLeft));
  return distances.indexOf(Math.min(...distances));
};

const useSlider = () => {
  const trackRef = useRef(null);
  const settleTimer = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => () => clearTimeout(settleTimer.current), []);
  // Đổi thẻ ngay khi bấm để bấm nhanh nhiều lần không bị hụt; khi vuốt thì chờ cuộn dừng.
  const goTo = (index) => {
    setActive(index);
    trackRef.current.scrollTo({ left: trackRef.current.children[index].offsetLeft });
  };
  const onScroll = () => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => setActive(findActive(trackRef.current)), SETTLE_DELAY);
  };
  return { trackRef, active, goTo, onScroll };
};

/** Khung cao theo thẻ đang xem để không chừa khoảng trống lớn dưới thẻ ngắn. */
const useActiveHeight = (trackRef, active) => {
  const [height, setHeight] = useState(null);
  useEffect(() => {
    const card = trackRef.current.children[active].firstElementChild;
    const observer = new ResizeObserver(() => setHeight(card.offsetHeight));
    observer.observe(card);
    return () => observer.disconnect();
  }, [trackRef, active]);
  return height ? { "--card-height": `${height}px` } : undefined;
};

/** Chỉ tự lướt khi slider nằm ngang giữa màn hình, để không chạy lúc người xem đang đọc phần khác. */
const useIsCentered = (ref) => {
  const [isCentered, setIsCentered] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsCentered(entry.isIntersecting), { rootMargin: "-45% 0px -45% 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return isCentered;
};

const SliderButton = ({ label, icon: Icon, className = "", ...props }) => (
  <button
    type="button"
    aria-label={label}
    className={`grid w-14 shrink-0 place-items-center text-lg transition-colors hover:bg-brand hover:text-white disabled:pointer-events-none disabled:text-muted/40 ${CELL} ${className}`}
    {...props}
  >
    <Icon aria-hidden />
  </button>
);

/** Vạch cam chạy đủ một vòng quanh mục đang xem thì sang thẻ kế. Nhịp dừng khi rê chuột hoặc dùng bàn phím nằm ở index.css. */
const TabProgress = ({ isRunning, onDone }) => (
  <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
    <rect pathLength="1" onAnimationEnd={onDone} className={`tab-outline ${isRunning ? "slide-progress" : ""}`} />
  </svg>
);

const ProjectTabs = ({ projects, active, onSelect, isRunning, onDone }) => {
  const pick = useLocalized();
  return (
    <ul className="flex flex-1 flex-wrap">
      {projects.map((project, index) => (
        <li key={project.tech.join()} className="grow">
          <button
            type="button"
            aria-current={index === active}
            onClick={() => onSelect(index)}
            className={`relative w-full px-5 py-4 text-sm font-semibold text-muted transition-colors hover:text-accent aria-[current=true]:text-accent ${CELL}`}
          >
            {index === active && <TabProgress isRunning={isRunning} onDone={onDone} />}
            {pick(project.shortTitle ?? project.title)}
          </button>
        </li>
      ))}
    </ul>
  );
};

const SliderControls = ({ active, last, isPlaying, onSelect, onToggle }) => {
  const { t } = useTranslation();
  return (
    <div className="flex shrink-0">
      <SliderButton label={t(isPlaying ? "work.pause" : "work.play")} icon={isPlaying ? FiPause : FiPlay} onClick={onToggle} className="slide-toggle motion-reduce:hidden" />
      <SliderButton label={t("work.previous")} icon={FiArrowLeft} disabled={active === 0} onClick={() => onSelect(active - 1)} className="max-md:hidden" />
      <SliderButton label={t("work.next")} icon={FiArrowRight} disabled={active === last} onClick={() => onSelect(active + 1)} className="max-md:hidden" />
    </div>
  );
};

const ProjectSlider = ({ projects, label }) => {
  const regionRef = useRef(null);
  const { trackRef, active, goTo, onScroll } = useSlider();
  const style = useActiveHeight(trackRef, active);
  const isCentered = useIsCentered(regionRef);
  const [isPlaying, setIsPlaying] = useState(true);
  const last = projects.length - 1;

  // Người xem đã tự chọn thẻ hoặc vuốt thì thôi tự lướt, muốn chạy tiếp thì bấm nút phát.
  const select = (index) => {
    setIsPlaying(false);
    goTo(index);
  };

  return (
    <div ref={regionRef} role="region" aria-roledescription="carousel" aria-label={label} className="carousel">
      <BorderedGrid>
        <div className="flex">
          <ProjectTabs projects={projects} active={active} onSelect={select} isRunning={isPlaying && isCentered} onDone={() => goTo(active === last ? 0 : active + 1)} />
          <SliderControls active={active} last={last} isPlaying={isPlaying} onSelect={select} onToggle={() => setIsPlaying(!isPlaying)} />
        </div>
        <ul ref={trackRef} onScroll={onScroll} onPointerDown={() => setIsPlaying(false)} style={style} className={`slider ${CELL}`}>
          {projects.map((project) => (
            <li key={project.tech.join()} className="w-full shrink-0 snap-start">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </BorderedGrid>
    </div>
  );
};

export default ProjectSlider;
