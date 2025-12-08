import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";
function CodingChallenge({ challenge, onSuccess }) {
  const [code, setCode] = useState(challenge.initialCode || "");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const runCode = () => {
    setIsRunning(true);
    const iframe = document.getElementById("preview-frame");
    if (!iframe) return;
    setOutput("");
    const htmlContent = `
      <html>
        <head>
          <style>
             body { 
               font-family: 'Segoe UI', sans-serif; 
               padding: 20px; 
               background: #f8fafc; 
               color: #334155; 
               display: flex; flex-direction: column; align-items: center; justify-content: center; height: 90vh;
             }
             h1 { color: #1e293b; margin-bottom: 20px; }
             .box { 
               width: 100px; height: 100px; 
               background: #3b82f6; 
               border-radius: 12px; 
               display: flex; align-items: center; justify-content: center; 
               color: white; font-weight: bold; 
               margin: 10px;
               transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
             }
             button {
               padding: 10px 20px; margin-top: 20px; 
               background: #475569; color: white; 
               border: none; border-radius: 6px; 
               cursor: pointer; font-size: 14px;
               transition: background 0.2s;
             }
             button:hover { background: #334155; }
          </style>
        </head>
        <body>
          <h1 id="title">Hello World</h1>
          <div id="box" class="box">Box</div>
          <p id="text" style="color:#64748b;">Sample Text</p>
          <button id="btn">Click Me</button>
          
          <script>
            window.console.log = function(...args) {
              window.parent.postMessage({ type: 'log', args }, '*');
            };
            
            try {
              ${code}
              
              setTimeout(() => {
                try {
                  const result = (function() { 
                    ${challenge.solutionCheck} 
                  })();
                  window.parent.postMessage({ type: 'result', success: result }, '*');
                } catch(e) {
                   console.log("Validation Logic Error: " + e.message);
                }
              }, 500); 
              
            } catch (e) {
              window.parent.postMessage({ type: 'error', message: e.toString() }, '*');
            }
          <\/script>
        </body>
      </html>
    `;
    const handleMessage = (e) => {
      if (e.data.type === "log") {
        setOutput((prev) => prev + "> " + e.data.args.join(" ") + "\n");
      } else if (e.data.type === "error") {
        setOutput((prev) => prev + "\u274C Error: " + e.data.message + "\n");
        setIsRunning(false);
        window.removeEventListener("message", handleMessage);
      } else if (e.data.type === "result") {
        if (e.data.success) {
          setOutput((prev) => prev + "\n\u2705 SUCCESS! Challenge Complete.");
          setTimeout(onSuccess, 1500);
        } else {
          setOutput((prev) => prev + "\n\u26A0\uFE0F Code ran, but task is not finished yet.");
        }
        setIsRunning(false);
        window.removeEventListener("message", handleMessage);
      }
    };
    window.addEventListener("message", handleMessage);
    iframe.contentWindow.location.reload();
    setTimeout(() => {
      iframe.contentDocument.open();
      iframe.contentDocument.write(htmlContent);
      iframe.contentDocument.close();
    }, 50);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col h-full bg-[#1e1e1e]", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-[#2d2d2d] p-4 border-b border-black shadow-md z-10", children: /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-start", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "font-bold text-yellow-400 mb-1 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("span", { children: "\u{1F680}" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 120,
            columnNumber: 15
          }, this),
          " Mission Objective"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 119,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-300 text-sm", children: challenge.instructions }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 122,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 118,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: runCode,
          disabled: isRunning,
          className: `px-6 py-2 rounded-full bg-green-600 text-white font-bold hover:bg-green-500 transition-all shadow-lg hover:shadow-green-500/30 ${isRunning ? "opacity-50" : ""}`,
          children: isRunning ? "Running..." : "Run \u25B6"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 124,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 117,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 116,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex-1 flex flex-col md:flex-row min-h-0", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-hidden flex flex-col border-r border-black relative", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "px-4 py-1 bg-[#1e1e1e] text-[10px] text-slate-500 uppercase tracking-wider font-bold select-none border-b border-[#333]", children: "script.js" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 138,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex-1 overflow-auto custom-scrollbar", children: /* @__PURE__ */ jsxDEV(
          Editor,
          {
            value: code,
            onValueChange: setCode,
            highlight: (code2) => Prism.highlight(code2, Prism.languages.javascript || Prism.languages.js, "javascript"),
            padding: 24,
            className: "font-mono text-sm min-h-full",
            style: {
              fontFamily: '"Fira Code", "Fira Mono", monospace',
              fontSize: 14,
              backgroundColor: "#1e1e1e",
              color: "#d4d4d4",
              lineHeight: 1.6
            }
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 140,
            columnNumber: 13
          },
          this
        ) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 139,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 137,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "h-[40vh] md:h-auto md:w-[45%] bg-[#0f172a] flex flex-col min-h-0", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex-1 bg-white relative overflow-hidden", children: [
          /* @__PURE__ */ jsxDEV(
            "iframe",
            {
              id: "preview-frame",
              className: "w-full h-full border-none",
              title: "preview"
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 161,
              columnNumber: 14
            },
            this
          ),
          !output && !isRunning && /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 flex items-center justify-center text-slate-300 text-xs bg-slate-100", children: /* @__PURE__ */ jsxDEV("span", { className: "bg-white px-3 py-1 rounded shadow-sm", children: "Preview Display" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 168,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 167,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 160,
          columnNumber: 12
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "h-32 bg-[#111] border-t border-[#333] flex flex-col", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "px-2 py-1 bg-[#222] text-[10px] text-slate-400 uppercase tracking-wider flex justify-between", children: [
            /* @__PURE__ */ jsxDEV("span", { children: "Console" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 176,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "cursor-pointer hover:text-white", onClick: () => setOutput(""), children: "Clear" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 177,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 175,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex-1 p-2 font-mono text-xs text-green-400 overflow-auto whitespace-pre-wrap", children: output || /* @__PURE__ */ jsxDEV("span", { className: "text-slate-600 italic opacity-30", children: "// Ready..." }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 180,
            columnNumber: 28
          }, this) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 179,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 174,
          columnNumber: 12
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 158,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 135,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 114,
    columnNumber: 5
  }, this);
}
export {
  CodingChallenge as default
};
