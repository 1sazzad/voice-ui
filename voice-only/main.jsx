import React from "react";
import ReactDOM from "react-dom/client";

import VoiceWidget from "../src/components/ai-voice/components/VoiceWidget";

import "../src/index.css";
import "../src/components/ai-voice/AIVoicePage.css";
import "./voice.css";

function App() {
    return (
        <main className="ai-voice-page standalone-voice-page">

            <div className="standalone-voice-heading">
                <span className="standalone-voice-badge">
                    FEXA AGENT
                </span>

                <h1>AI Voice Assistant</h1>

                <p>Experience our voice conversation demo</p>
            </div>

            <VoiceWidget />

            <div className="standalone-voice-footer">
                Powered by Fexa Agent
            </div>

        </main>
    );
}

ReactDOM.createRoot(
    document.getElementById("root")
).render(<App />);