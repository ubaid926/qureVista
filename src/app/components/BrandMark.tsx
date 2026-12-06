import Image from "next/image";

interface BrandMarkProps {
  className: string;
  sizes: string;
  loading?: "eager" | "lazy";
  lightTagline?: boolean;
}

export default function BrandMark({
  className,
  sizes,
  loading,
  lightTagline = false,
}: BrandMarkProps) {
  return (
    <Image
      src={lightTagline ? "/qurevista-logo-white-tagline.png" : "/qurevista-logo.png"}
      alt=""
      width={1320}
      height={960}
      sizes={sizes}
      loading={loading}
      fetchPriority={loading === "eager" ? "high" : undefined}
      className={className}
    />
  );
}
