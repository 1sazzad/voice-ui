import React, { useRef, useState } from "react";
import { Play } from "lucide-react";
import VoiceSectionTitle from "./VoiceSectionTitle";
import VoiceWidget from "./VoiceWidget";
import { demoVideo } from "../data/voiceData";

const VoiceDemo = () => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const hasVideo = Boolean(demoVideo.src) && !videoError;

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <section id="voice-demo" className="voice-demo-section">
      <VoiceSectionTitle eyebrow="LIVE DEMO">
        See How AI Voice Chat Works for Your Business.
      </VoiceSectionTitle>

      <div className="voice-laptop">
        <div
          className={`voice-laptop-screen ${hasVideo ? "has-video" : ""}`}
        >
          {hasVideo ? (
            <>
              <video
                ref={videoRef}
                className="voice-demo-video"
                src={demoVideo.src}
                poster={demoVideo.poster}
                controls={started}
                playsInline
                preload="none"
                onPlay={() => {
                  setPlaying(true);
                  setStarted(true);
                }}
                onPause={() => setPlaying(false)}
                onEnded={() => {
                  setPlaying(false);
                  setStarted(false);
                }}
                onError={() => {
                  setVideoError(true);
                  setPlaying(false);
                  setStarted(false);
                }}
              />

              {!playing && !started && (
                <button
                  className="voice-video-overlay"
                  onClick={togglePlay}
                  aria-label="Play demo video"
                >
                  <span className="voice-video-play">
                    <Play size={30} fill="currentColor" />
                  </span>
                  <span className="voice-video-caption">Watch the demo</span>
                </button>
              )}
            </>
          ) : (
            <VoiceWidget />
          )}
        </div>
      </div>

      <div className="voice-laptop-base" aria-hidden="true" />
    </section>
  );
};

export default VoiceDemo;