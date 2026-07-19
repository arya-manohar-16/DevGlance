import React, { useState, useRef, useEffect } from "react";
import { SearchIcon, XIcon, ChevronDownIcon } from "lucide-react";
import { getDifficultyBadgeClass } from "../lib/utils";

function ProblemSearchSelect({ problems, value, onChange, placeholder = "Search for a problem..." }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Find the currently selected problem for display
  const selectedProblem = problems.find(
    (p) => p.id === value || p.title === value
  );

  // Filter problems based on search query
  const filteredProblems = problems.filter((problem) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      problem.title.toLowerCase().includes(query) ||
      problem.category.toLowerCase().includes(query) ||
      problem.difficulty.toLowerCase().includes(query)
    );
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (problem) => {
    onChange(problem);
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setSearchQuery("");
    inputRef.current?.focus();
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Search Input / Selected Display */}
      <div
        className={`flex items-center gap-2 w-full input transition-all duration-200 cursor-pointer ${
          isOpen
            ? "input-info border-info/50 shadow-[0_0_12px_rgba(var(--color-info)/0.15)]"
            : "hover:input-info"
        }`}
        onClick={() => {
          setIsOpen(true);
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
      >
        <SearchIcon className="size-4 text-base-content/40 shrink-0" />
        {isOpen ? (
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-base-content/40"
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsOpen(false);
                setSearchQuery("");
              }
            }}
          />
        ) : (
          <span
            className={`flex-1 text-sm truncate ${
              selectedProblem ? "text-base-content" : "text-base-content/40"
            }`}
          >
            {selectedProblem
              ? `${selectedProblem.title} (${selectedProblem.difficulty})`
              : placeholder}
          </span>
        )}
        {searchQuery && isOpen ? (
          <button
            className="btn btn-ghost btn-xs btn-circle"
            onClick={handleClear}
          >
            <XIcon className="size-3" />
          </button>
        ) : (
          <ChevronDownIcon
            className={`size-4 text-base-content/40 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-base-100 border border-base-300 rounded-xl shadow-2xl max-h-64 overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-150">
          {filteredProblems.length === 0 ? (
            <div className="p-4 text-center text-base-content/50 text-sm">
              <SearchIcon className="size-5 mx-auto mb-2 opacity-50" />
              No problems found matching "{searchQuery}"
            </div>
          ) : (
            filteredProblems.map((problem) => {
              const isSelected =
                selectedProblem?.id === problem.id;
              return (
                <button
                  key={problem.id}
                  type="button"
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors duration-100 hover:bg-base-200 border-b border-base-300/50 last:border-b-0 ${
                    isSelected ? "bg-info/10" : ""
                  }`}
                  onClick={() => handleSelect(problem)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-medium text-sm truncate ${
                          isSelected ? "text-info" : "text-base-content"
                        }`}
                      >
                        {problem.title}
                      </span>
                      <span
                        className={`badge badge-xs ${getDifficultyBadgeClass(
                          problem.difficulty
                        )}`}
                      >
                        {problem.difficulty}
                      </span>
                    </div>
                    <p className="text-xs text-base-content/50 mt-0.5 truncate">
                      {problem.category}
                    </p>
                  </div>
                  {isSelected && (
                    <span className="text-info text-xs font-medium shrink-0">
                      Selected
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default ProblemSearchSelect;
