import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", id }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${centered ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`heading-lg mt-5 ${tone === "light" ? "text-white" : "text-forest"}`}>
        {title}
      </h2>
      {intro && (
        <p className={`lead mt-5 ${tone === "light" ? "text-white/70" : ""} ${centered ? "mx-auto max-w-2xl" : ""}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
