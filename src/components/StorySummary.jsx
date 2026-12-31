import {
  BookOpen,
  CheckCircle2
} from "lucide-react";

export default function StorySummary({ story }) {
  if (!story) return null;

  const highlights = Array.isArray(story.highlights)
    ? story.highlights
    : [];

  return (
    <section className="story-summary">

      <div className="section-eyebrow">
        <BookOpen size={18} />
        THE COMPANY IN 60 SECONDS
      </div>

      <h2>{story.headline}</h2>

      <p className="story-description">
        {story.summary}
      </p>

      {highlights.length > 0 && (
        <div className="story-highlights">
          {highlights.map((highlight, index) => (
            <div
              className="highlight-item"
              key={index}
            >
              <CheckCircle2 size={18} />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}