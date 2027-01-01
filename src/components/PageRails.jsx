/** Hai dải chấm bi và đường nét đứt dọc hai bên như myt.vn, chỉ hiện khi màn hình đủ rộng. */
const PageRails = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] hidden overflow-hidden min-[1360px]:block">
    <div className="absolute inset-y-0 left-1/2 w-[1520px] -translate-x-1/2">
      <div className="rail left-0" />
      <div className="rail right-0" />
    </div>
  </div>
);

export default PageRails;
