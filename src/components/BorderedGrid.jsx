const MARKER_POSITIONS = ["-left-[7px] -top-[7px]", "-right-[7px] -top-[7px]", "-left-[7px] -bottom-[7px]", "-right-[7px] -bottom-[7px]"];

/** Khung chỉ có viền trên và trái, mỗi ô có viền phải và dưới, nên các ô dùng chung đường kẻ 1px. */
export const CELL = "border-b border-r border-line bg-surface";

/** Lưới kẻ mảnh của myt.vn: các ô dính liền, bốn góc có ô vuông nhỏ. */
const BorderedGrid = ({ as: Tag = "div", className = "", children }) => (
  <div className="relative border-l border-t border-line">
    {MARKER_POSITIONS.map((position) => (
      <span key={position} aria-hidden className={`pointer-events-none absolute z-10 h-3.5 w-3.5 border border-line bg-surface ${position}`} />
    ))}
    <Tag className={className}>{children}</Tag>
  </div>
);

export const IconTile = ({ icon: Icon }) => (
  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center bg-brand/10 text-xl text-brand">
    <Icon />
  </span>
);

export default BorderedGrid;
