import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, useVideoConfig, Audio } from "remotion";
const Slide = ({ title, text, code, audioUrl, index }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(frame, [0, 20], [50, 0], { extrapolateRight: "clamp" });
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: {
    backgroundColor: index % 2 === 0 ? "#1e293b" : "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    opacity
  }, children: [
    audioUrl && /* @__PURE__ */ jsxDEV(Audio, { src: audioUrl }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 19,
      columnNumber: 20
    }),
    /* @__PURE__ */ jsxDEV("div", { style: { transform: `translateY(${y}px)`, width: "100%", maxWidth: "600px" }, children: [
      /* @__PURE__ */ jsxDEV("h1", { style: {
        color: "#60a5fa",
        fontSize: 48,
        marginBottom: 30,
        textAlign: "center",
        fontFamily: "sans-serif",
        fontWeight: "bold",
        lineHeight: 1.2,
        textShadow: "0 4px 10px rgba(0,0,0,0.5)"
      }, children: title }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 22,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { style: {
        color: "#e2e8f0",
        fontSize: 24,
        lineHeight: 1.5,
        marginBottom: 40,
        textAlign: "center",
        fontFamily: "sans-serif",
        backgroundColor: "rgba(0,0,0,0.3)",
        padding: 24,
        borderRadius: 12,
        backdropFilter: "blur(5px)",
        wordWrap: "break-word"
      }, children: text }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 35,
        columnNumber: 9
      }),
      code && /* @__PURE__ */ jsxDEV("div", { style: {
        backgroundColor: "#000",
        padding: 20,
        borderRadius: 15,
        fontFamily: "monospace",
        color: "#4ade80",
        fontSize: 16,
        whiteSpace: "pre-wrap",
        border: "2px solid #334155",
        boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
        textAlign: "left",
        maxHeight: "400px",
        overflow: "hidden",
        width: "100%"
      }, children: code }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 52,
        columnNumber: 11
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 21,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 12,
    columnNumber: 5
  });
};
const LessonComposition = ({ slides }) => {
  let currentStart = 0;
  if (!slides || slides.length === 0) return null;
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "#000" }, children: slides.map((slide, index) => {
    const duration = slide.durationInFrames || 150;
    const from = currentStart;
    currentStart += duration;
    return /* @__PURE__ */ jsxDEV(Sequence, { from, durationInFrames: duration, children: /* @__PURE__ */ jsxDEV(Slide, { ...slide, index }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 89,
      columnNumber: 13
    }) }, index, false, {
      fileName: "<stdin>",
      lineNumber: 88,
      columnNumber: 11
    });
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 81,
    columnNumber: 5
  });
};
export {
  LessonComposition
};
