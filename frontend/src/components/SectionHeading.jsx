import { Reveal } from "./motion";

export default function SectionHeading({ title, children }) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-14">
      <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>}
    </Reveal>
  );
}
