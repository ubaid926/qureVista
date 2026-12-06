export default function SectionDivider({
  afterPagination = false,
}: {
  afterPagination?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`bg-white py-6 sm:py-9 lg:pb-[52px] ${
        afterPagination ? "lg:pt-9" : "lg:pt-[62px]"
      }`}
    >
      <div className="mx-auto h-10 w-px bg-[#4f8ef7] lg:h-[50px]" />
    </div>
  );
}
