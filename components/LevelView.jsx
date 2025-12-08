import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect } from "react";
import { Player } from "@websim/remotion/player";
import { LessonComposition } from "./remotion/LessonComposition.jsx";
import Quiz from "./Quiz.jsx";
import CodingChallenge from "./CodingChallenge.jsx";
import confetti from "canvas-confetti";
function LevelView({ level, onComplete, onBack }) {
  const [phase, setPhase] = useState("loading");
  const [aiContent, setAiContent] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    generateLevelContent();
  }, [level]);
  const generateLevelContent = async () => {
    try {
      setPhase("loading");
      const prompt = `
        Create a coding lesson.
        Topic: ${level.topic}
        Description: ${level.description}
        Context: Javascript (ES6), HTML, CSS.

        Return JSON ONLY with this schema:
        {
          "slides": [
            { "title": "string", "text": "string (short explanation, max 20 words)", "code": "string (optional code snippet)" }
          ],
          "quiz": [
            { "question": "string", "options": ["string"], "correctIndex": number }
          ],
          "challenge": {
            "instructions": "string (clear task instructions)",
            "initialCode": "string (starting code)",
            "solutionCheck": "string (JS code body that returns true if correct. Assume 'document' is available)"
          }
        }

        For the coding challenge:
        The environment has these HTML elements pre-loaded that the user must manipulate: 
        <h1 id="title">Hello</h1>, <div id="box">Box</div>, <p id="text">Text</p>, <button id="btn">Button</button>.

        Make it fun, simple, and concise. 3-5 slides. 2 quiz questions. 1 simple coding task directly related to the topic.
      `;
      const completion = await websim.chat.completions.create({
        messages: [
          { role: "system", content: "You are a coding tutor. Output strict JSON only. No markdown formatting." },
          { role: "user", content: prompt }
        ],
        json: true
      });
      const content = JSON.parse(completion.content);
      setAiContent(content);
      setPhase("video");
    } catch (err) {
      console.error(err);
      setError("Failed to summon the knowledge spirits. Please try again.");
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
  if (phase === "loading") {
    return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center h-full bg-slate-900 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-[url('asset_bg_space.png')] bg-cover opacity-20" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 91,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "z-10 flex flex-col items-center", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "animate-spin text-6xl mb-6", children: "\u{1F52E}" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 93,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("h2", { className: "text-2xl font-bold animate-pulse text-purple-300", children: [
          "Generating Level ",
          level.id,
          "..."
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 94,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-sm mt-2", children: level.title }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 95,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 92,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 90,
      columnNumber: 7
    }, this);
  }
  if (error) {
    return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center h-full text-red-400 bg-slate-900", children: [
      /* @__PURE__ */ jsxDEV("p", { children: error }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 104,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "mt-4 px-4 py-2 bg-slate-700 rounded hover:bg-slate-600", children: "Back to Map" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 105,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 103,
      columnNumber: 7
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col bg-slate-900 relative", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between p-3 border-b border-slate-700 bg-slate-800 z-50 shadow-lg", children: [
      /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "text-slate-400 hover:text-white flex items-center gap-1 text-sm font-bold", children: [
        /* @__PURE__ */ jsxDEV("span", { children: "\u276E" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 115,
          columnNumber: 11
        }, this),
        " Map"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 114,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("h2", { className: "font-bold text-base text-white", children: level.title }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 117,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: `text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-bold
            ${phase === "video" ? "bg-blue-900 text-blue-200" : ""}
            ${phase === "quiz" ? "bg-purple-900 text-purple-200" : ""}
            ${phase === "code" ? "bg-green-900 text-green-200" : ""}
        `, children: phase.toUpperCase() }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 118,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 113,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-hidden relative", children: [
      phase === "video" && /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col items-center justify-center p-4 bg-black", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-full max-w-[400px] aspect-[9/16] bg-slate-900 shadow-2xl rounded-xl overflow-hidden ring-1 ring-slate-700 relative", children: /* @__PURE__ */ jsxDEV(
          Player,
          {
            component: LessonComposition,
            inputProps: { slides: aiContent.slides },
            durationInFrames: aiContent.slides.length * 150,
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
            lineNumber: 132,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 131,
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
            lineNumber: 145,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 130,
        columnNumber: 11
      }, this),
      phase === "quiz" && /* @__PURE__ */ jsxDEV(Quiz, { questions: aiContent.quiz, onComplete: handleQuizPass }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 155,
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
          lineNumber: 159,
          columnNumber: 11
        },
        this
      ),
      phase === "success" && /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 z-50 flex flex-col items-center justify-center bg-green-900/90 backdrop-blur-md", children: [
        /* @__PURE__ */ jsxDEV(
          motion.div,
          {
            initial: { scale: 0 },
            animate: { scale: 1 },
            className: "text-8xl mb-4",
            children: "\u{1F389}"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 167,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("h2", { className: "text-4xl font-bold text-white mb-2 drop-shadow-md", children: "Level Complete!" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 174,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-green-200 text-lg", children: "Knowledge +100" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 175,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 166,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 128,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 111,
    columnNumber: 5
  }, this);
}
export {
  LevelView as default
};
