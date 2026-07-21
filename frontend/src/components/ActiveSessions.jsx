import { useState } from "react";
import {
  ArrowRightIcon,
  Code2Icon,
  CrownIcon,
  MonitorCog,
  UsersIcon,
  ZapIcon,
  LoaderIcon,
  LockIcon,
  SearchIcon,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { getDifficultyBadgeClass } from "../lib/utils";
import { useJoinSession } from "../hooks/useSessions";

function ActiveSessions({ sessions, isLoading, isUserInSession }) {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [password, setPassword] = useState("");
  
  const joinSessionMutation = useJoinSession();
  const navigate = useNavigate();

  const filteredSessions = sessions.filter(s => {
    if (filter === "public" && !s.isPublic) return false;
    if (filter === "private" && s.isPublic) return false;
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const hostMatch = s.host?.name?.toLowerCase().includes(q);
      const probMatch = s.problem?.toLowerCase().includes(q);
      if (!hostMatch && !probMatch) return false;
    }
    return true;
  });

  const handleJoinClick = (session) => {
    if (isUserInSession(session) || session.isPublic) {
      navigate(`/session/${session._id}`);
    } else {
      setSelectedSession(session);
      setPassword("");
      setPasswordModalOpen(true);
    }
  };

  const handlePasswordSubmit = () => {
    joinSessionMutation.mutate({ id: selectedSession._id, password }, {
      onSuccess: () => {
        setPasswordModalOpen(false);
        navigate(`/session/${selectedSession._id}`);
      }
    });
  };

  return (
    <div className="lg:col-span-2 card bg-base-100/70 backdrop-blur-md border-2 border-info/60 hover:border-info hover:scale-101 transition-all duration-200 h-full">
      <div className="card-body">
        {/* HEADERS SECTION */}
        <div className="flex items-center justify-between mb-6">
          {/* TITLE AND ICON */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-info to-primary rounded-xl">
              <ZapIcon className="size-5" />
            </div>
            <h2 className="text-2xl font-black">Live Sessions</h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="size-2 bg-success rounded-full" />
            <span className="text-sm font-medium text-success">{sessions.length} active</span>
          </div>
        </div>

        {/* FILTERS & SEARCH SECTION */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 opacity-50" />
            <input 
              type="text" 
              placeholder="Search by host or problem..." 
              className="input input-bordered input-sm w-full pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="join">
            <button className={`btn btn-sm join-item ${filter === "all" ? "btn-active" : ""}`} onClick={() => setFilter("all")}>All</button>
            <button className={`btn btn-sm join-item ${filter === "public" ? "btn-active" : ""}`} onClick={() => setFilter("public")}>Public</button>
            <button className={`btn btn-sm join-item ${filter === "private" ? "btn-active" : ""}`} onClick={() => setFilter("private")}>Private</button>
          </div>
        </div>

        {/* SESSIONS LIST */}
        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <LoaderIcon className="size-10 animate-spin text-info" />
            </div>
          ) : filteredSessions.length > 0 ? (
            filteredSessions.map((session) => (
              <div
                key={session._id}
                className="card bg-base-200/50 backdrop-blur-sm border-2 border-base-300 hover:border-info/80 transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-4 p-5">
                  {/* LEFT SIDE */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative size-14 rounded-xl bg-gradient-to-br from-info to-primary flex items-center justify-center">
                      <Code2Icon className="size-7 text-white" />
                      <div className="absolute -top-1 -right-1 size-4 bg-success rounded-full border-2 border-base-100" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg truncate">{session.problem}</h3>
                        <span
                          className={`badge badge-sm ${getDifficultyBadgeClass(
                            session.difficulty
                          )}`}
                        >
                          {session.difficulty.slice(0, 1).toUpperCase() +
                            session.difficulty.slice(1)}
                        </span>
                        {!session.isPublic && (
                          <span className="badge badge-sm badge-warning gap-1">
                            <LockIcon className="size-3" /> Private
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm opacity-80">
                        <div className="flex items-center gap-1.5">
                          <CrownIcon className="size-4" />
                          <span className="font-medium">{session.host?.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <UsersIcon className="size-4" />
                          <span className="text-xs">{session.participant ? "2/2" : "1/2"}</span>
                        </div>
                        {session.participant && !isUserInSession(session) ? (
                          <span className="badge badge-error badge-sm">FULL</span>
                        ) : (
                          <span className="badge badge-success badge-sm">OPEN</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {session.participant && !isUserInSession(session) ? (
                    <button className="btn btn-disabled btn-sm">Full</button>
                  ) : (
                    <button 
                      onClick={() => handleJoinClick(session)} 
                      className="btn btn-info btn-sm gap-2"
                    >
                      {isUserInSession(session) ? "Rejoin" : "Join"}
                      <ArrowRightIcon className="size-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4  rounded-3xl flex items-center justify-center">
                <img src="/logo_.png" alt="DevGlance Logo" />
              </div>
              <p className="text-lg font-semibold opacity-70 mb-1">No active sessions found</p>
            </div>
          )}
        </div>
      </div>

      {/* PASSWORD MODAL */}
      {passwordModalOpen && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Enter Password for {selectedSession?.problem}</h3>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input 
                type="password" 
                placeholder="Session Password" 
                className="input input-bordered" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
            </div>
            <div className="modal-action">
              <button className="btn" onClick={() => setPasswordModalOpen(false)}>Cancel</button>
              <button 
                className="btn btn-primary" 
                onClick={handlePasswordSubmit}
                disabled={joinSessionMutation.isPending || !password}
              >
                {joinSessionMutation.isPending ? <LoaderIcon className="size-4 animate-spin" /> : null}
                Join
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setPasswordModalOpen(false)}></div>
        </div>
      )}
    </div>
  );
}

export default ActiveSessions;