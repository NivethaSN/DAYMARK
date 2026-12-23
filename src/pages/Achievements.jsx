
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const milestones = [
  {
    id: "first-habit",
    title: "First Habit",
    description: "Created your very first habit.",
    icon: "🌱",
    color: "bg-day-mint",
  },
  {
    id: "seven-day-streak",
    title: "7-Day Streak",
    description: "Completed a habit for 7 consecutive days.",
    icon: "🔥",
    color: "bg-day-yellow",
  },
  {
    id: "thirty-completions",
    title: "30 Completions",
    description: "Completed habits 30 times.",
    icon: "🏅",
    color: "bg-day-lavender",
  },
];

function Achievements() {
  const unlockedAchievements = useSelector(
    (state) => state.achievements.achievements
  );

  const totalCompletions = useSelector(
    (state) => state.achievements.totalCompletions
  );

  const unlockedCount = milestones.filter((milestone) =>
    unlockedAchievements.some(
      (achievement) => achievement.id === milestone.id
    )
  ).length;

  return (
    <div className="max-w-6xl mx-auto">

      {/* Page Heading */}
      <div className="mb-8">
        <p className="text-day-muted text-sm font-semibold tracking-widest">
          YOUR MILESTONES
        </p>

        <h1 className="text-3xl font-bold mt-2">
          Achievements 🏆
        </h1>

        <p className="text-day-muted mt-2">
          Every small step deserves to be celebrated.
        </p>
      </div>

      {/* Achievement Summary */}
      <div className="bg-day-navy text-white rounded-3xl p-7 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          <div>
            <p className="text-white/70 text-sm">
              Unlocked achievements
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {unlockedCount} / {milestones.length}
            </h2>
          </div>

          <div>
            <p className="text-white/70 text-sm">
              Total completions
            </p>
            <h2 className="text-3xl font-bold mt-2">
              {totalCompletions}
            </h2>
          </div>

          <div>
            <p className="text-white/70 text-sm">
              Your progress
            </p>
            <div className="w-full bg-white/20 rounded-full h-3 mt-4">
              <div
                className="bg-day-coral h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${(unlockedCount / milestones.length) * 100}%`,
                }}
              />
            </div>
            <p className="text-sm mt-2">
              {Math.round(
                (unlockedCount / milestones.length) * 100
              )}% completed
            </p>
          </div>

        </div>
      </div>

      {/* Achievement Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {milestones.map((milestone, index) => {
          const unlocked = unlockedAchievements.some(
            (achievement) => achievement.id === milestone.id
          );

          return (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`rounded-3xl p-6 shadow-sm border border-black/5 ${
                unlocked ? milestone.color : "bg-gray-100"
              }`}
            >

              <div className="flex justify-between items-start">

                <div className={`text-5xl ${
                  unlocked ? "" : "grayscale opacity-40"
                }`}>
                  {milestone.icon}
                </div>

                <span
                  className={`text-xs font-bold px-3 py-2 rounded-full ${
                    unlocked
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {unlocked ? "UNLOCKED" : "LOCKED"}
                </span>

              </div>

              <h2 className="text-xl font-bold mt-6">
                {milestone.title}
              </h2>

              <p className="text-day-muted text-sm mt-2">
                {milestone.description}
              </p>

              {unlocked && (
                <p className="text-green-700 font-semibold text-sm mt-5">
                  ✓ Achievement completed!
                </p>
              )}

              {!unlocked && (
                <p className="text-gray-500 text-sm mt-5">
                  Keep going! You can unlock this.
                </p>
              )}

            </motion.div>
          );
        })}

      </div>

    </div>
  );
}

export default Achievements;
