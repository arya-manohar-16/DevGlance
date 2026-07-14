import React, { useState } from "react";
import { getDifficultyBadgeClass } from "../lib/utils";
import AIAssistant from "./AIAssistant";
import { Send, SparkleIcon, SparklesIcon } from "lucide-react";

function ProblemDescription({
  problem,
  currentProblemId,
  onProblemChange,
  allProblems,
  code,
  language,
}) {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="h-full flex flex-col bg-base-200">
      {/* Header */}
      <div className="p-6 bg-base-100 border-b border-base-300">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-3xl font-bold text-base-content">
            {problem.title}
          </h1>
          <span
            className={`badge ${getDifficultyBadgeClass(problem.difficulty)}`}
          >
            {problem.difficulty}
          </span>
        </div>
        <p className="text-base-content/60">{problem.category}</p>
        {/* ProblemSelector */}
        <div className="mt-4 hover:scale-101 transition-all">
          <select
            className="select select-sm w-full hover:select-info"
            value={currentProblemId}
            onChange={(e) => onProblemChange(e.target.value)}
          >
            {allProblems.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} - {p.difficulty}
              </option>
            ))}
          </select>
        </div>

        {/* Tabs */}
        <div className="tabs tabs-boxed mt-4 bg-base-200 w-fit">
          <button
            type="button"
            className={`group tab ${
              activeTab === "description" ? "tab-active" : ""
            }`}
            onClick={() => setActiveTab("description")}
          >
            <span
              className={`transition-colors duration-200 ${
                activeTab === "description"
                  ? "text-white"
                  : "group-hover:text-white"
              }`}
            >
              Description
            </span>
          </button>
          <button
            type="button"
            className={`group tab ${
              activeTab === "assistant" ? "tab-active" : ""
            }`}
            onClick={() => setActiveTab("assistant")}
          >
            <SparklesIcon
              className={`w-4 h-4 transition-colors duration-200 ${
                activeTab === "assistant"
                  ? "text-info"
                  : "text-base group-hover:text-info"
              }`}
            />
            <span className="pl-1 transition-colors duration-200 group-hover:text-white">
              AI Assistant
            </span>
          </button>
        </div>
      </div>

      {activeTab === "description" ? (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* description */}
          <div className="bg-base-100 rounded-xl shadow-sm p-5 border border-base-300">
            <h2 className="text-xl font-bold text-base-content">Description</h2>
            <div className="space-y-3 text-base leading-relaxed">
              <p className="text-base-content/90">{problem.description.text}</p>
              {problem.description.notes.map((note, idx) => (
                <p key={idx} className="text-base-content/90">
                  {note}
                </p>
              ))}
            </div>
          </div>
          {/* examples section */}
          <div className="bg-base-100 rounded-xl shadow-sm p-5 border border-base-300">
            <h2 className="text-xl font-bold mb-4 text-base-content">
              Examples
            </h2>
            <div className="space-y-4">
              {problem.examples.map((example, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="badge badge-sm">{idx + 1}</span>
                    <p className="font-semibold text-base-content">
                      Example {idx + 1}
                    </p>
                  </div>
                  <div className="bg-base-200 rounded-lg p-4 font-mono text-sm space-y-1.5">
                    <div className="flex gap-2">
                      <span className="text-info font-bold min-w-[70px]">
                        Input:
                      </span>
                      <span>{example.input}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-primary-content font-bold min-w-[70px]">
                        Output:
                      </span>
                      <span>{example.output}</span>
                    </div>
                    {example.explanation && (
                      <div className="pt-2 border-t border-base-300 mt-2">
                        <span className="text-base-content/60 font-sans text-xs">
                          <span className="font-semibold">Explanation:</span>{" "}
                          {example.explanation}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* constraints */}
          <div className="bg-base-100 rounded-xl shadow-sm p-5 border border-base-300">
            <h2 className="text-xl font-bold mb-4 text-base-content">
              Constraints
            </h2>
            <ul className="space-y-2 text-base-content/90">
              {problem.constraints.map((constraint, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-info -mt-[3px]">•</span>
                  <code className="text-sm">{constraint}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-hidden">
          <AIAssistant problem={problem} code={code} language={language} />
        </div>
      )}
    </div>
  );
}

export default ProblemDescription;
