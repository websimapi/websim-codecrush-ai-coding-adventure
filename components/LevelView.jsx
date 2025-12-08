import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect } from "react";
import { Player } from "@websim/remotion/player";
import { LessonComposition } from "./remotion/LessonComposition.jsx";
import Quiz from "./Quiz.jsx";
import CodingChallenge from "./CodingChallenge.jsx";
import confetti from "canvas-confetti";
const room = new WebsimSocket();
function LevelView({ level, onComplete, onBack }) {
  const [phase, setPhase] = useState("loading");
  const [aiContent, setAiContent] = useState(null);
  const [error, setError] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState("Initializing...");
  useEffect(() => {
    generateLevelContent();
  }, [level]);
  const generateLevelContent = async () => {
    try {
      setPhase("loading");
      setError(null);
      setLoadingStatus("Checking knowledge base...");
      let cachedRecords = [];
      try {
        cachedRecords = await room.collection("level_content_v3").filter({ level_id: level.id }).getList();
      } catch (cacheErr) {
        console.warn("Cache lookup failed, proceeding to generate:", cacheErr);
      }
      if (cachedRecords && cachedRecords.length > 0) {
        console.log("Found cached content", cachedRecords[0]);
        setAiContent(cachedRecords[0].data);
        setPhase("video");
        return;
      }
      setLoadingStatus("Consulting the AI Oracle...");
      const prompt = `
        Create a comprehensive, step-by-step coding lesson for a beginner.
        Topic: ${level.topic}
        Description: ${level.description}
        Tech Stack: Javascript (ES6), HTML, CSS.

        You must return a valid JSON object with the following structure:
        {
          "slides": [
            { 
              "title": "Title of the slide", 
              "text": "The exact spoken narration script. Be very detailed. Explain 'why' and 'how'. (40-80 words per slide)", 
              "code": "Code snippet illustrating the concept. Required for at least 50% of slides." 
            }
          ],
          "quiz": [
            { "question": "Quiz question testing the concept", "options": ["Option A", "Option B", "Option C", "Option D"], "correctIndex": 0 }
          ],
          "challenge": {
            "instructions": "Clear instructions for the coding task. Mention which elements to select by ID.",
            "initialCode": "// Starter code\\n",
            "solutionCheck": "JS code that returns true if the task is done correctly. Use document.getElementById to check DOM."
          }
        }

        CRITICAL REQUIREMENTS:
        1. The "slides" MUST explicitly teach the syntax and logic required to pass the "quiz" and "challenge".
        2. Break down complex concepts into multiple slides. Aim for 6-8 slides.
        3. The "challenge" environment has these hidden HTML elements: <h1 id="title"></h1>, <div id="box"></div>, <p id="text"></p>, <button id="btn"></button>.
        4. Challenge tasks should involve DOM manipulation (e.g., change text, change color on click, etc.).
        5. Provide at least 2 quiz questions.
      `;
      const completion = await websim.chat.completions.create({
        messages: [
          { role: "system", content: "You are a master coding tutor. Output strictly valid JSON." },
          { role: "user", content: prompt }
        ],
        json: true
      });
      const content = JSON.parse(completion.content);
      setLoadingStatus("Synthesizing voice modules...");
      const processedSlides = [];
      for (let i = 0; i < content.slides.length; i++) {
        const slide = content.slides[i];
        setLoadingStatus(`Synthesizing slide ${i + 1}/${content.slides.length}...`);
        const ttsResult = await websim.textToSpeech({
          text: slide.text,
          voice: "en-male"
        });
        let permanentUrl = ttsResult.url;
        try {
          const response = await fetch(ttsResult.url);
          const blob = await response.blob();
          const file = new File([blob], `level_${level.id}_slide_${i}.mp3`, { type: "audio/mpeg" });
          permanentUrl = await websim.upload(file);
        } catch (uploadErr) {
          console.error("Failed to upload TTS asset to permanent storage, using temp url:", uploadErr);
        }
        const wordCount = slide.text.split(/\s+/).length;
        const durationInSeconds = wordCount * 0.4 + 3;
        const durationInFrames = Math.floor(durationInSeconds * 30);
        processedSlides.push({
          ...slide,
          audioUrl: permanentUrl,
          durationInFrames: Math.max(durationInFrames, 120)
          // Minimum 4 seconds
        });
      }
      const finalContent = {
        ...content,
        slides: processedSlides
      };
      setLoadingStatus("Saving to database...");
      try {
        await room.collection("level_content_v3").create({
          level_id: level.id,
          data: finalContent
        });
      } catch (saveErr) {
        console.error("Failed to save to cache:", saveErr);
      }
      setAiContent(finalContent);
      setPhase("video");
    } catch (err) {
      console.error(err);
      setError("Failed to generate level. " + (err.message || "Unknown error"));
    }
  };
  const handleVideoComplete = () => {
    setPhase("quiz");
  };
  const handleQuizPass = () => {
    setPhase("code");
  };
  const handleCodePass = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#a855f7", "#ec4899", "#3b82f6"]
    });
    setPhase("success");
    setTimeout(() => {
      onComplete();
    }, 4e3);
  };
  const totalDuration = aiContent?.slides?.reduce((acc, s) => acc + (s.durationInFrames || 150), 0) || 300;
  if (phase === "loading") {
    return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center h-full bg-slate-900 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[url('asset_bg_space.png')] bg-cover opacity-20" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 182,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "z-10 flex flex-col items-center max-w-md text-center p-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "animate-spin text-6xl mb-6", children: "\u{1F52E}" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 184,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("h2", { className: "text-2xl font-bold animate-pulse text-purple-300", children: [
          "Generating Level ",
          level.id,
          "..."
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 185,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-sm mt-4 font-mono", children: loadingStatus }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 186,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "w-64 h-2 bg-slate-800 rounded-full mt-4 overflow-hidden", children: /* @__PURE__ */ jsxDEV("div", { className: "h-full bg-purple-500 animate-pulse w-full origin-left scale-x-[0.5] transition-transform duration-500" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 188,
          columnNumber: 14
        }, this) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 187,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 183,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 181,
      columnNumber: 7
    }, this);
  }
  if (error) {
    return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center h-full text-red-400 bg-slate-900", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "text-4xl mb-4", children: "\u26A0\uFE0F" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 198,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-center px-4 mb-4", children: error }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 199,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4", children: [
        /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "px-6 py-2 bg-slate-700 rounded-full hover:bg-slate-600 font-bold text-white transition-colors", children: "Back to Map" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 201,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("button", { onClick: generateLevelContent, className: "px-6 py-2 bg-purple-600 rounded-full hover:bg-purple-500 font-bold text-white transition-colors", children: "Try Again" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 202,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 200,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 197,
      columnNumber: 7
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col bg-slate-900 relative", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between p-3 border-b border-slate-700 bg-slate-800 z-50 shadow-lg", children: [
      /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "text-slate-400 hover:text-white flex items-center gap-1 text-sm font-bold transition-colors", children: [
        /* @__PURE__ */ jsxDEV("span", { children: "\u276E" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 213,
          columnNumber: 11
        }, this),
        " Map"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 212,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("h2", { className: "font-bold text-base text-white", children: level.title }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 215,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-bold transition-colors duration-500
            ${phase === "video" ? "bg-blue-900 text-blue-200" : ""}
            ${phase === "quiz" ? "bg-purple-900 text-purple-200" : ""}
            ${phase === "code" ? "bg-green-900 text-green-200" : ""}
            ${phase === "success" ? "bg-yellow-900 text-yellow-200" : ""}
        `, children: phase.toUpperCase() }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 216,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 211,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-hidden relative", children: [
      phase === "video" && /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col items-center justify-center p-4 bg-black", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-full max-w-[400px] aspect-[9/16] bg-slate-900 shadow-2xl rounded-xl overflow-hidden ring-1 ring-slate-700 relative", children: /* @__PURE__ */ jsxDEV(
          Player,
          {
            component: LessonComposition,
            inputProps: { slides: aiContent.slides },
            durationInFrames: totalDuration,
            fps: 30,
            compositionWidth: 540,
            compositionHeight: 960,
            controls: true,
            autoPlay: true,
            loop: false,
            style: { width: "100%", height: "100%" }
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 231,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 230,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleVideoComplete,
            className: "absolute bottom-8 right-8 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold rounded-full shadow-lg transition-transform hover:scale-105 flex items-center gap-2 z-50",
            children: "Start Quiz \u279C"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 244,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 229,
        columnNumber: 11
      }, this),
      phase === "quiz" && /* @__PURE__ */ jsxDEV(Quiz, { questions: aiContent.quiz, onComplete: handleQuizPass }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 254,
        columnNumber: 11
      }, this),
      phase === "code" && /* @__PURE__ */ jsxDEV(
        CodingChallenge,
        {
          challenge: aiContent.challenge,
          onSuccess: handleCodePass
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 258,
          columnNumber: 11
        },
        this
      ),
      phase === "success" && /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 z-50 flex flex-col items-center justify-center bg-green-900/90 backdrop-blur-md", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-8xl mb-6 animate-bounce", children: "\u{1F389}" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 266,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("h2", { className: "text-4xl font-bold text-white mb-2 drop-shadow-md", children: "Level Complete!" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 267,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-green-200 text-lg mb-8", children: "Knowledge +100" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 268,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 265,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 227,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 209,
    columnNumber: 5
  }, this);
}
export {
  LevelView as default
};
