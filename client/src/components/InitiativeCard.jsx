import { useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';

export default function InitiativeCard({ initiative }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="initiative-card">
      <div className="initiative-media-wrap">
        {!imgFailed ? (
          <img
            src={initiative.image}
            alt={initiative.alt}
            className="initiative-img"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="initiative-fallback" aria-label={initiative.alt}>
            <div className="initiative-fallback-orb" />
            <span className="initiative-fallback-emoji" aria-hidden="true">
              {initiative.emoji}
            </span>
            <span className="initiative-fallback-badge">{initiative.badge}</span>
            <span className="initiative-fallback-title">{initiative.title}</span>
          </div>
        )}
        <span className="initiative-float-badge">{initiative.badge}</span>
      </div>

      <div className="initiative-body">
        <h3 className="initiative-title">{initiative.title}</h3>
        <p className="initiative-desc">{initiative.description}</p>

        <div className="initiative-highlight">
          <Sparkles size={14} />
          <span>{initiative.highlight}</span>
        </div>

        <div className="initiative-footer">
          <a
            href={initiative.link}
            target="_blank"
            rel="noopener noreferrer"
            className="initiative-link"
          >
            Learn More <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
