"use client";
import { useParams } from "next/navigation";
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
export default function MissionDetailPage() {
  const { id } = useParams();
  const mission = missions.find(
    (item) => item.id === Number(id)
  );

  if (!mission) {
    return (
      <main className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#212529]">
            Mission Not Found
          </h1>
          <p className="mt-3 text-gray-600">
            The mission you are looking for does not exist.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F9FA] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Mission Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#2A9D8F]">
                Cleanup Mission
              </p>

              <h1 className="mt-2 text-4xl font-bold text-[#212529]">
                {mission.title}
              </h1>
            </div>

            <span className="shrink-0 bg-[#2A9D8F]/10 text-[#2A9D8F] px-4 py-2 rounded-full text-sm font-semibold">
              Open
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 text-gray-600 leading-relaxed">
            {mission.description}
          </p>

          {/* Mission Information */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div className="bg-[#F8F9FA] rounded-lg p-4">
              <p className="text-sm text-gray-500">Location</p>
              <p className="mt-1 font-semibold text-[#212529]">
                {mission.location}
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-lg p-4">
              <p className="text-sm text-gray-500">Date</p>
              <p className="mt-1 font-semibold text-[#212529]">
                {mission.date}
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-lg p-4">
              <p className="text-sm text-gray-500">Participants</p>
              <p className="mt-1 font-semibold text-[#212529]">
                {mission.participants} / {mission.capacity}
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-lg p-4">
              <p className="text-sm text-gray-500">Reward</p>
              <p className="mt-1 font-semibold text-[#2A9D8F]">
                {mission.points} EcoPoints
              </p>
            </div>

          </div>

          {/* Join Button */}
          <button
            className="mt-8 w-full bg-[#2A9D8F] hover:bg-[#238276] text-white font-semibold py-3.5 rounded-lg transition-colors"
          >
            Join Mission
          </button>

        </div>
      </div>
    </main>
  );
}
