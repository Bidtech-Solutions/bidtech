type Props = {
  align?: "center" | "left";
  className?: string;
};

export function SectionHeadingAccent({
  align = "center",
  className = "mt-3.5",
}: Props) {
  const justifyClass = align === "left" ? "justify-start" : "justify-center";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-1.5 ${justifyClass} ${className}`}
    >
      <span className="h-[3px] w-8 rounded-full bg-[#45a02e]" />
      <span className="h-[3px] w-5 rounded-full bg-[#facc15]" />
      <span className="h-[3px] w-4 rounded-full bg-[#38bdf8]" />
    </div>
  );
}
