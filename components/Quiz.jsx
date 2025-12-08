import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState } from "react";
import { motion } from "framer-motion";
function Quiz({ questions, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const currentQuestion = questions[currentIndex];
  const handleSelect = (idx) => {
    if (feedback) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setFeedback("correct");
      new Audio("asset_sfx_correct.mp3").play().catch((e) => {
      });
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          setCurrentIndex((prev) => prev + 1);
          setSelectedOption(null);
          setFeedback(null);
        } else {
          onComplete();
        }
      }, 1500);
    } else {
      setFeedback("wrong");
      new Audio("asset_sfx_wrong.mp3").play().catch((e) => {
      });
      setTimeout(() => {
        setSelectedOption(null);
        setFeedback(null);
      }, 1e3);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "h-full flex flex-col items-center justify-center p-6 w-full bg-slate-900", children: /* @__PURE__ */ jsxDEV(
    motion.div,
    {
      initial: { opacity: 0, x: 50 },
      animate: { opacity: 1, x: 0 },
      className: "w-full max-w-lg bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700",
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-slate-400 text-xs uppercase tracking-widest mb-8", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "Quiz Time" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 46,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: [
            currentIndex + 1,
            " / ",
            questions.length
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 47,
            columnNumber: 11
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 45,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { className: "text-2xl font-bold text-white mb-8 leading-snug", children: currentQuestion.question }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 50,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: currentQuestion.options.map((option, idx) => {
          let baseClass = "w-full p-5 rounded-xl text-left transition-all border-2 font-semibold text-sm relative overflow-hidden ";
          if (feedback === "correct" && idx === currentQuestion.correctIndex) {
            baseClass += "bg-green-600 border-green-400 text-white shadow-[0_0_20px_rgba(34,197,94,0.5)]";
          } else if (feedback === "wrong" && idx === selectedOption) {
            baseClass += "bg-red-600 border-red-400 text-white";
          } else if (selectedOption === null) {
            baseClass += "bg-slate-700 border-slate-600 hover:bg-slate-600 hover:border-slate-500 text-slate-200 hover:translate-x-1";
          } else {
            baseClass += "bg-slate-700 border-slate-600 opacity-30 blur-[1px]";
          }
          return /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleSelect(idx),
              className: baseClass,
              disabled: feedback !== null,
              children: option
            },
            idx,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 68,
              columnNumber: 15
            },
            this
          );
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 54,
          columnNumber: 9
        }, this),
        feedback === "correct" && /* @__PURE__ */ jsxDEV(motion.div, { initial: { scale: 0 }, animate: { scale: 1 }, className: "mt-6 text-center text-green-400 font-bold", children: "Correct!" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 81,
          columnNumber: 11
        }, this)
      ]
    },
    currentIndex,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 39,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 38,
    columnNumber: 5
  }, this);
}
export {
  Quiz as default
};
