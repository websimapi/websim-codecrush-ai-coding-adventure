import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
function MapView({ levels, unlockedLevels, onLevelSelect }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full h-full overflow-y-auto map-bg relative scrollbar-hide", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 opacity-30 pointer-events-none overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-10 left-10 w-64 h-64 bg-purple-600 rounded-full blur-[100px]" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 12,
        columnNumber: 10
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-20 right-10 w-80 h-80 bg-blue-600 rounded-full blur-[100px]" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 13,
        columnNumber: 10
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1/2 left-1/2 w-96 h-96 bg-pink-600 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 opacity-50" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 14,
        columnNumber: 10
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 11,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-md mx-auto py-20 px-4 relative flex flex-col items-center gap-16", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "text-center z-10 mb-4", children: [
        /* @__PURE__ */ jsxDEV("h1", { className: "text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 drop-shadow-lg mb-2", children: "CodeCrush" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 19,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-purple-200 text-sm font-medium tracking-wide uppercase", children: "Saga of the Script" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 22,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 18,
        columnNumber: 9
      }, this),
      levels.map((level, index) => {
        const isUnlocked = unlockedLevels[level.id];
        const isCompleted = unlockedLevels[level.id] === "completed";
        const xOffset = index % 2 === 0 ? -40 : 40;
        return /* @__PURE__ */ jsxDEV("div", { className: "relative group z-10", style: { transform: `translateX(${xOffset}px)` }, children: [
          index < levels.length - 1 && /* @__PURE__ */ jsxDEV(
            "div",
            {
              className: `absolute top-full left-1/2 w-2 h-20 -ml-1 bg-slate-700/50 -z-10`,
              style: {
                transform: index % 2 === 0 ? "rotate(25deg) scaleY(1.2)" : "rotate(-25deg) scaleY(1.2)",
                transformOrigin: "top center",
                height: "80px"
              },
              children: isCompleted && /* @__PURE__ */ jsxDEV("div", { className: "w-full h-full bg-green-500/50 animate-pulse" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 44,
                columnNumber: 24
              }, this)
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 36,
              columnNumber: 18
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            motion.button,
            {
              whileHover: isUnlocked ? { scale: 1.15, rotate: 5 } : {},
              whileTap: isUnlocked ? { scale: 0.9 } : {},
              onClick: () => onLevelSelect(level.id),
              disabled: !isUnlocked,
              className: `w-20 h-20 rounded-[2rem] flex items-center justify-center border-b-4 shadow-xl transition-all relative
                  ${isCompleted ? "bg-gradient-to-br from-green-400 to-emerald-600 border-emerald-800 shadow-emerald-900/50" : isUnlocked ? "bg-gradient-to-br from-pink-400 to-purple-600 border-purple-800 animate-bounce-slow shadow-purple-900/50" : "bg-slate-800 border-slate-900 shadow-none opacity-50 grayscale"}
                `,
              children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-3xl filter drop-shadow-lg select-none", children: level.icon }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 63,
                  columnNumber: 17
                }, this),
                isCompleted && /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-2 -right-2 text-yellow-300 text-xl drop-shadow", children: "\u2605" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 67,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "<stdin>",
              lineNumber: 49,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: `absolute top-1/2 -translate-y-1/2 ${index % 2 === 0 ? "left-full ml-6 text-left" : "right-full mr-6 text-right"} w-40 pointer-events-none`, children: /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              initial: { opacity: 0, x: index % 2 === 0 ? -10 : 10 },
              whileInView: { opacity: 1, x: 0 },
              className: `flex flex-col ${index % 2 !== 0 ? "items-end" : "items-start"}`,
              children: [
                /* @__PURE__ */ jsxDEV("span", { className: `text-xs font-bold uppercase tracking-wider mb-1 ${isUnlocked ? "text-yellow-400" : "text-slate-600"}`, children: [
                  "Level ",
                  level.id
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 78,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { className: `text-sm font-bold leading-tight ${isUnlocked ? "text-white text-shadow-sm" : "text-slate-500"}`, children: level.title }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 81,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "<stdin>",
              lineNumber: 73,
              columnNumber: 17
            },
            this
          ) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 72,
            columnNumber: 15
          }, this)
        ] }, level.id, true, {
          fileName: "<stdin>",
          lineNumber: 33,
          columnNumber: 13
        }, this);
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "h-20" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 90,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 17,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 9,
    columnNumber: 5
  }, this);
}
export {
  MapView as default
};
