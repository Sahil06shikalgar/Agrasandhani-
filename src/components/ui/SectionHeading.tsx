import { FadeIn } from "@/components/ui/MotionPrimitives";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <FadeIn y={12} className={center ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2 className="display text-4xl md:text-5xl leading-[1.08] tracking-[-0.02em] text-[#f5f5f7] text-balance">
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base md:text-lg leading-8 text-muted ${center ? "mx-auto" : ""}`}>
          {description}
        </p>
      ) : null}
    </FadeIn>
  );
}
