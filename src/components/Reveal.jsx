import { useEffect, useRef, useState } from "react";

/** Trượt nhẹ lên khi cuộn tới, chỉ một lần. Tắt JavaScript thì index.html cho hiện luôn nội dung. */
const Reveal = ({ as: Tag = "div", className = "", order = 0, children, ...rest }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (visible) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), { rootMargin: "0px 0px -8% 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);
  return (
    <Tag ref={ref} style={{ "--order": order }} className={`reveal ${visible ? "is-visible" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
