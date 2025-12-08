import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
const Slide = ({ title, text, code, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(frame, [0, 20], [50, 0], { extrapolateRight: "clamp" });
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: {
    backgroundColor: index % 2 === 0 ? "#1e293b" : "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    opacity
  }, children: /* @__PURE__ */ jsxDEV("div", { style: { transform: `translateY(${y}px)`, width: "100%" }, children: [
    /* @__PURE__ */ jsxDEV("h1", { style: {
      color: "#60a5fa",
      fontSize: 48,
      marginBottom: 30,
      textAlign: "center",
      fontFamily: "sans-serif",
      fontWeight: "bold"
    }, children: title }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 21,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("p", { style: {
      color: "#e2e8f0",
      fontSize: 28,
      lineHeight: 1.5,
      marginBottom: 40,
      textAlign: "center",
      fontFamily: "sans-serif"
    }, children: text }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 32,
      columnNumber: 9
    }),
    code && /* @__PURE__ */ jsxDEV("div", { style: {
      backgroundColor: "#000",
      padding: 20,
      borderRadius: 15,
      fontFamily: "monospace",
      color: "#4ade80",
      fontSize: 24,
      whiteSpace: "pre-wrap",
      border: "2px solid #334155",
      boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
    }, children: code }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 44,
      columnNumber: 11
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 20,
    columnNumber: 7
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 13,
    columnNumber: 5
  });
};
const LessonComposition = ({ slides }) => {
  const SLIDE_DURATION = 150;
  if (!slides || slides.length === 0) return null;
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "#000" }, children: slides.map((slide, index) => /* @__PURE__ */ jsxDEV(Sequence, { from: index * SLIDE_DURATION, durationInFrames: SLIDE_DURATION, children: /* @__PURE__ */ jsxDEV(Slide, { ...slide, index }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 72,
    columnNumber: 11
  }) }, index, false, {
    fileName: "<stdin>",
    lineNumber: 71,
    columnNumber: 9
  })) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 69,
    columnNumber: 5
  });
};
export {
  LessonComposition
};
