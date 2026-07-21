import { TrophyIcon, UsersIcon } from "lucide-react";

function StatsCards({ activeSessionsCount, recentSessionsCount }) {
  return (
    <div className="lg:col-span-1 grid grid-cols-1 gap-6">
      {/* Active Count */}
      <div className="card bg-base-100/70 backdrop-blur-md border-2 hover:scale-101 border-info/60 hover:border-info duration-200 transition-all">
        <div className="card-body">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-info/10 rounded-2xl">
              <UsersIcon className="w-7 h-7 text-info" />
            </div>
            <div className="badge badge-info ">Live</div>
          </div>
          <div className="text-4xl font-black mb-1">{activeSessionsCount}</div>
          <div className="text-sm opacity-60">Active Sessions</div>
        </div>
      </div>

      {/* Recent Count */}
      <div className="card bg-base-100/70 backdrop-blur-md border-2 hover:scale-101 border-info/60 hover:border-info duration-200 transition-all">
        <div className="card-body">
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 bg-info/10 rounded-2xl">
              <TrophyIcon className="w-7 h-7 text-info" />
            </div>
          </div>
          <div className="text-4xl font-black mb-1">{recentSessionsCount}</div>
          <div className="text-sm opacity-60">Total Sessions</div>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;