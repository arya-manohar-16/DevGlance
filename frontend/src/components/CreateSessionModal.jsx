import React from "react";
import { PROBLEMS } from "../data/problems";
import { Code2Icon, Loader2Icon, PlusIcon } from "lucide-react";
import { LoaderIcon } from "react-hot-toast";
import ProblemSearchSelect from "./ProblemSearchSelect";

function CreateSessionModal({
  isOpen,
  onClose,
  roomConfig,
  setRoomConfig,
  onCreateRoom,
  isCreating,
}) {
  const problems = Object.values(PROBLEMS);
  if (!isOpen) return null;
  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <h3 className="font-bold text-2xl mb-6">Create New Session</h3>
        <div className="space-y-8">
          {/* problem section */}
          <div className="space-y-2">
            <label className="label">
              <span className="label-text font-semibold">Select Problem</span>
              <span className="label-text-alt text-error">*</span>
            </label>
            <ProblemSearchSelect
              problems={problems}
              value={roomConfig.problem}
              onChange={(selectedProblem) => {
                setRoomConfig({
                  ...roomConfig,
                  difficulty: selectedProblem.difficulty,
                  problem: selectedProblem.title,
                });
              }}
              placeholder="Search for a coding problem..."
            />
          </div>
          {/* privacy section */}
          <div className="space-y-4">
            <label className="label cursor-pointer flex justify-start gap-4">
              <span className="label-text font-semibold">Public Session</span>
              <input type="checkbox" className="toggle toggle-primary" checked={roomConfig.isPublic} onChange={(e) => setRoomConfig({...roomConfig, isPublic: e.target.checked})} />
            </label>
            {!roomConfig.isPublic && (
              <div className="space-y-2">
                <label className="label">
                  <span className="label-text font-semibold">Password</span>
                  <span className="label-text-alt text-error">*</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter session password"
                  className="input input-bordered w-full"
                  value={roomConfig.password}
                  onChange={(e) => setRoomConfig({ ...roomConfig, password: e.target.value })}
                />
              </div>
            )}
          </div>
          {/* Room summary */}
          {roomConfig.problem && (
            <div className="alert alert-success">
              <Code2Icon className="size-5" />
              <div>
                <p className="font-semibold">Room Summary:</p>
                <p>
                  Problem:{" "}
                  <span className="font-medium">{roomConfig.problem}</span>
                </p>
                <p>
                  Max Participants:{" "}
                  <span className="font-medium">2 (1-on-1 session)</span>
                </p>
              </div>
            </div>
          )}
        </div>
        <div className="modal-action">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary gap-2"
            onClick={onCreateRoom}
            disabled={isCreating || !roomConfig.problem || (!roomConfig.isPublic && !roomConfig.password)}
          >
            {isCreating ? (
              <Loader2Icon className="size-5 animate-spin" />
            ) : (
              <PlusIcon className="size-5" />
            )}

            {isCreating ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
}

export default CreateSessionModal;
