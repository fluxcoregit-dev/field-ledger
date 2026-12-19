import type { Guide } from "@/lib/guides";

export function GuideSection({ guide }: { guide: Guide }) {
  return (
    <div className="article mt-10 max-w-3xl">
      {guide.explanation.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </div>
  );
}
