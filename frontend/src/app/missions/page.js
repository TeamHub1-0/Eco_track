
const missions = [
  {
    id: 1,
    title: "Campus Cleanup",
    description: "Help clean up waste around the campus area.",
    location: "UTYCC Campus",
    date: "December 5, 2026",
    participants: 8,
    capacity: 15,
    points: 150,
  },
  {
    id: 2,
    title: "Park Cleanup",
    description: "Join the community to clean up the local park.",
    location: "City Park",
    date: "December 8, 2026",
    participants: 12,
    capacity: 20,
    points: 100,
  },
  {
    id: 3,
    title: "Neighborhood Cleanup",
    description: "Make our neighborhood cleaner and greener.",
    location: "Downtown",
    date: "December 12, 2026",
    participants: 5,
    capacity: 10,
    points: 200,
  },
];

export default function MissionsPage() {
  return (
    <main className="min-h-screen bg-[#F8F9FA] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-[#212529]">
            Cleanup Missions
          </h1>

          <p className="mt-3 text-gray-600">
            Join a cleanup mission and earn EcoPoints while helping your community.
          </p>
        </div>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {missions.map((mission) => (
            <div
              key={mission.id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              {/* Mission Title */}
              <h2 className="text-xl font-bold text-[#212529]">
                {mission.title}
              </h2>

              {/* Description */}
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {mission.description}
              </p>

              {/* Mission Information */}
              <div className="mt-5 space-y-3 text-sm">

                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium text-[#212529]">
                    Location:
                  </span>
                  {mission.location}
                </div>

                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium text-[#212529]">
                    Date:
                  </span>
                  {mission.date}
                </div>

                <div className="flex items-center text-gray-600">
                  <span className="w-24 font-medium text-[#212529]">
                    Members:
                  </span>
                  {mission.participants} / {mission.capacity}
                </div>

              </div>

              {/* Points */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[#2A9D8F] font-bold">
                  {mission.points} EcoPoints
                </span>

                <span className="text-xs font-medium bg-[#2A9D8F]/10 text-[#2A9D8F] px-3 py-1 rounded-full">
                  Open
                </span>
              </div>

              {/* View Mission Button */}
              <button
                className="mt-6 w-full bg-[#2A9D8F] hover:bg-[#238276] text-white font-medium py-3 rounded-lg transition-colors"
              >
                View Mission
              </button>
            </div>
          ))}

        </div>
      </div>
    </main>
  );
}
