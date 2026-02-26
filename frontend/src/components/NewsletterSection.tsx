"use client";


interface Newsletter {
  id: number;
  title: string;
  coverImage: string;
  pdfUrl: string;
}

interface Props {
  newsletters: Newsletter[];
}

export default function NewsletterSection({ newsletters }: Props) {
  return (
    <section className="newsletter-section">
      {/* Header */}
      <div className="newsletter-header">
        <div>
          <h1>NewsLetters</h1>
          <p>
            Go beyond the finished space. Explore the insights,
            inspiration, collaborations, and ideas that quietly
            shape our world.
          </p>
        </div>
        <div className="explore-link">Explore Insights</div>
      </div>

     {/* Grid */}
<div className="newsletter-grid">
  {newsletters?.slice(0, 2).map((item, index) => (
    <div
      key={item.id}
      className={`newsletter-wrapper ${
        index === 0 ? "large" : "small"
      }`}
    >
      <a
        href={item.pdfUrl}
        target="_blank"
        className="newsletter-card"
      >
        {item.coverImage && (
          <img src={item.coverImage} alt={item.title}  className="newsletter-image"/>
        )}
      </a>

      {/* CONTENT BELOW IMAGE */}
      <div className="newsletter-content">
        <h3>{item.title}</h3>
        <a
          href={item.pdfUrl}
          target="_blank"
          className="read-more"
        >
          READ MORE
        </a>
      </div>
    </div>
  ))}
</div>


    </section>
  );
}
