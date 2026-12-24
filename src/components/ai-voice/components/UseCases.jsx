import React from "react";
import VoiceSectionTitle from "./VoiceSectionTitle";
import { useCases } from "../data/voiceData";

const UseCases = () => {
  return (
    <section id="solutions" className="voice-usecases">
      <VoiceSectionTitle eyebrow="USE CASES">
        One AI Voice Agent for Every Business
      </VoiceSectionTitle>

      <div className="usecases-grid">
        {useCases.map(({ slug, title, description, image, icon: Icon }) => (
          <a
            href={`/ai-voice/use-cases/${slug}`}
            className="usecase-card"
            key={slug}
          >
            <div
              className={`usecase-image${image ? "" : " usecase-image--fallback"}`}
              style={image ? { backgroundImage: `url(${image})` } : undefined}
            >
              {!image && Icon ? (
                <span className="usecase-fallback-icon" aria-hidden="true">
                  <Icon size={32} strokeWidth={1.7} />
                </span>
              ) : null}
            </div>
            <div className="usecase-body">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="voice-stats">
        <div><strong>5x</strong><span>More Engagement</span></div>
        <div><strong>24/7</strong><span>Availability</span></div>
        <div><strong>10x</strong><span>Faster Response</span></div>
        <div><strong>99.9%</strong><span>Uptime</span></div>
      </div>
    </section>
  );
};

export default UseCases;