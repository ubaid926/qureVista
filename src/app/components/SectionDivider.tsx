export default function SectionDivider({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`bg-white ${
        compact ? "py-2 sm:py-3 lg:py-4" : "py-6 sm:py-9 lg:pb-[52px] lg:pt-[62px]"
      }`}
    >
      <div className="mx-auto h-10 w-px bg-[#4f8ef7] lg:h-[50px]" />
    </div>
  );
}
