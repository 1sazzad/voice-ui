import React, { useEffect } from "react";

import "../src/components/ai-voice/AIVoicePage.css";

import VoiceHero from "../src/components/ai-voice/components/VoiceHero";
import UseCases from "../src/components/ai-voice/components/UseCases";
import TrustedBusinesses from "../src/components/ai-voice/components/TrustedBusinesses";
import VoiceFeatures from "../src/components/ai-voice/components/VoiceFeatures";
import VoiceDemo from "../src/components/ai-voice/components/VoiceDemo";
import HowItWorks from "../src/components/ai-voice/components/HowItWorks";
import Languages from "../src/components/ai-voice/components/Languages";
import OmniChannel from "../src/components/ai-voice/components/OmniChannel";
import LeadManagement from "../src/components/ai-voice/components/LeadManagement";
import KeyFeatures from "../src/components/ai-voice/components/KeyFeatures";
import Infrastructure from "../src/components/ai-voice/components/Infrastructure";
import Integrations from "../src/components/ai-voice/components/Integrations";
import Testimonials from "../src/components/ai-voice/components/Testimonials";
import FAQ from "../src/components/ai-voice/components/FAQ";
import VoiceFooter from "./VoiceFooter";
import LeadPackages from "../src/components/ai-voice/components/LeadPackages";

const AIVoicePage = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".ai-voice-page section, .ai-voice-page .animate-item"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <main className="ai-voice-page">
      <VoiceHero />
      
      <UseCases />

      <TrustedBusinesses />

      <VoiceFeatures />

      <VoiceDemo />

      <HowItWorks />

      <Languages />

      <OmniChannel />

      <LeadManagement />

      <KeyFeatures />

      <Infrastructure />

      <Integrations />

      <Testimonials />

      <LeadPackages/>

      <FAQ />

      <VoiceFooter />
    </main>
  );
};

export default AIVoicePage;

