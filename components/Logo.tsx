import Image from "next/image";
import { SITE } from "@/lib/site";

type Props = {
  className?: string;
  /** height of the monogram in px */
  size?: number;
};

/**
 * Brand mark. If SITE.logoSrc is set, uses the real file (auto-inverted to
 * white). Otherwise renders a vector recreation of the EM monogram + wordmark,
 * which inherits `currentColor` (white over the video).
 */
export default function Logo({ className = "", size = 28 }: Props) {
  if (SITE.logoSrc) {
    return (
      <Image
        src={SITE.logoSrc}
        alt="EM Barber"
        width={size * 3.2}
        height={size}
        priority
        className={`w-auto invert ${className}`}
        style={{ height: size * 1.7 }}
      />
    );
  }

  return (
    <span
      className={`inline-flex flex-col items-center leading-none text-bone ${className}`}
    >
      {/* EM monogram (vector recreation) */}
      <svg
        viewBox="0 0 100 64"
        fill="none"
        stroke="currentColor"
        strokeWidth={9}
        strokeLinecap="square"
        style={{ height: size, width: "auto" }}
        aria-label="EM"
      >
        {/* E */}
        <path d="M11 11 V53 M11 11 H41 M11 32 H35 M11 53 H41" />
        {/* M */}
        <path d="M57 53 V11 L73 40 L89 11 V53" strokeLinejoin="miter" />
      </svg>

      {/* divider + wordmark */}
      <span
        className="mt-[0.35em] h-px bg-current opacity-50"
        style={{ width: size * 1.4 }}
      />
      <span
        className="mt-[0.4em] font-sans font-medium uppercase opacity-90"
        style={{ fontSize: size * 0.24, letterSpacing: "0.42em", paddingLeft: "0.42em" }}
      >
        Barber
      </span>
    </span>
  );
}
