import { isPortrait } from "@/lib/data";

// Orientation-aware frame: portrait photos get tall frames, landscape photos get
// wide frames. object-cover then never cuts faces — the Ramit rule.
export default function Frame({
  src,
  alt,
  eager = false,
  rounded = "rounded-3xl",
  imgClass = "",
  className = "",
  children,
}: {
  src: string;
  alt: string;
  eager?: boolean;
  rounded?: string;
  imgClass?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const tall = isPortrait(src);
  return (
    <div className={`group/frame relative overflow-hidden bg-coal/5 ${tall ? "aspect-[3/4]" : "aspect-[3/2]"} ${rounded} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className={`h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/frame:scale-[1.045] ${imgClass}`}
      />
      {children}
    </div>
  );
}
