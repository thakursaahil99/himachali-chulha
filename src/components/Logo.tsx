import Image from "next/image";
import logo from "@/assets/brand/logo.webp";

/**
 * Himachali Chulha brand logo: the clay chulha, snow peaks and carved wooden
 * sign. Source art lives in src/assets/brand/logo.webp (transparent
 * background); public/logo.png is the same art for schema.org / social use.
 *
 * The wrapping <Link> carries the accessible name, so the image is decorative.
 */
export function Logo({ priority = false, className = "" }: { priority?: boolean; className?: string; markSize?: number; sub?: boolean }) {
  return (
    <Image
      src={logo}
      alt=""
      className={`logo-img ${className}`}
      priority={priority}
      sizes="(max-width: 600px) 110px, 260px"
      quality={90}
    />
  );
}
