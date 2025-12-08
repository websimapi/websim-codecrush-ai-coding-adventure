import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect } from "react";
import MapView from "./MapView.jsx";
import LevelView from "./LevelView.jsx";
import { LEVELS } from "../utils/curriculum.js";
const loadProgress = () => {
  try {
    const saved = localStorage.getItem("codecrush_progress");
    return saved ? JSON.parse(saved) : { 1: true };
  } catch (e) {
    return { 1: true };
  }
};
function App() {
  const [currentView, setCurrentView] = useState("map");
  const [selectedLevelId, setSelectedLevelId] = useState(null);
  const [unlockedLevels, setUnlockedLevels] = useState(loadProgress());
  useEffect(() => {
    localStorage.setItem("codecrush_progress", JSON.stringify(unlockedLevels));
  }, [unlockedLevels]);
  const handleLevelSelect = (levelId) => {
    if (unlockedLevels[levelId]) {
      setSelectedLevelId(levelId);
      setCurrentView("level");
    }
  };
  const handleLevelComplete = (levelId) => {
    const nextLevel = levelId + 1;
    setUnlockedLevels((prev) => ({
      ...prev,
      [levelId]: "completed",
      [nextLevel]: true
    }));
    setCurrentView("map");
  };
  const handleBack = () => {
    setCurrentView("map");
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full h-full bg-slate-900 text-white", children: [
    currentView === "map" && /* @__PURE__ */ jsxDEV(
      MapView,
      {
        levels: LEVELS,
        unlockedLevels,
        onLevelSelect: handleLevelSelect
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 50,
        columnNumber: 9
      },
      this
    ),
    currentView === "level" && selectedLevelId && /* @__PURE__ */ jsxDEV(
      LevelView,
      {
        level: LEVELS.find((l) => l.id === selectedLevelId),
        onComplete: () => handleLevelComplete(selectedLevelId),
        onBack: handleBack
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 57,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 48,
    columnNumber: 5
  }, this);
}
export {
  App as default
};
