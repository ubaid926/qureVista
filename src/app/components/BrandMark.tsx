import Image from "next/image";

interface BrandMarkProps {
  alt?: string;
  className: string;
  sizes: string;
  loading?: "eager" | "lazy";
  onDarkBackground?: boolean;
}

export default function BrandMark({
  alt = "",
  className,
  sizes,
  loading,
  onDarkBackground = false,
}: BrandMarkProps) {
  return (
    <Image
      src="/qurevista-logo.png"
      alt={alt}
      width={1320}
      height={960}
      sizes={sizes}
      loading={loading}
      fetchPriority={loading === "eager" ? "high" : undefined}
      className={className}
      style={onDarkBackground ? { filter: "brightness(0) invert(1)" } : undefined}
    />
  );
}
