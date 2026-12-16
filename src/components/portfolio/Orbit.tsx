/** Decorative orbiting system shown beside the hero text. */
export function Orbit() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-[26rem]">
      <div className="absolute inset-0 rounded-full border border-border" />
      <div className="orbit-spin absolute inset-0">
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-star shadow-glow" />
      </div>
      <div className="absolute inset-[16%] rounded-full border border-dashed border-primary/30" />
      <div className="orbit-spin absolute inset-[16%] [animation-direction:reverse] [animation-duration:55s]">
        <span className="absolute bottom-0 left-1/2 size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-primary" />
        <span className="absolute left-0 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" />
      </div>
      <div className="absolute inset-[33%] rounded-full border border-border" />
      <div className="absolute inset-[40%] rounded-full bg-(image:--gradient-starlight) opacity-90 shadow-glow blur-[1px]" />
      <div className="absolute inset-[30%] rounded-full bg-primary/20 blur-3xl" />
    </div>
  );
}
