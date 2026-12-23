
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addHabit, editHabit } from "../features/habits/habitSlice";
import { toggleHabitCompletion } from "../features/tracking/dailyTrackingSlice";
import { Plus, Trash2 } from "lucide-react";
import { getHabitStreaks } from "../utils/streakUtils";
import { unlockAchievement, incrementCompletions, decrementCompletions } from "../features/achievements/achievementSlice";

function Habits() {
    // Read habits from Redux store
    const habits = useSelector((state) => state.habits.habits);
    const completedByDate = useSelector((state) => state.dailyTracking.completedByDate);
    const totalCompletions = useSelector((state) => state.achievements.totalCompletions);

    // Dispatch Redux actions
    const dispatch = useDispatch();

    // Local state for the input field
    const [habitName, setHabitName] = useState("");
    const [category, setCategory] = useState("Learning");
    const [frequency, setFrequency] = useState("Daily");
    const [editingHabitId, setEditingHabitId] = useState(null);

    const today = new Date();

    const todayKey = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const todayCompletedHabits = completedByDate[todayKey] || [];

    // Add a new habit
    const handleSubmitHabit = (e) => {
        e.preventDefault();

        if (!habitName.trim()) return;

        if (editingHabitId) {
            // Update existing habit
            dispatch(
                editHabit({
                    id: editingHabitId,
                    updatedData: {
                        name: habitName.trim(),
                        category,
                        frequency,
                    },
                })
            );

            setEditingHabitId(null);
        } else {
            // Add new habit
            const newHabit = {
                id: crypto.randomUUID(),
                name: habitName.trim(),
                category,
                frequency,
                completed: false,
                createdAt: new Date().toISOString(),
            };
            if (habits.length === 0) {
                dispatch(
                    unlockAchievement({
                        id: "first-habit",
                        title: "First Habit",
                        description: "Created your first habit.",
                        icon: "🌱",
                    })
                );
            }

            dispatch(addHabit(newHabit));
        }

        // Clear the form
        setHabitName("");
        setCategory("Learning");
        setFrequency("Daily");
    };

    const handleToggleCompletion = (habitId) => {
        const alreadyCompleted = todayCompletedHabits.includes(habitId);

        // If already completed, allow unmarking without increasing the count
        if (alreadyCompleted) {
            dispatch(
                toggleHabitCompletion({
                    habitId,
                    date: todayKey,
                })
            );

            dispatch(decrementCompletions());

            return;
        }

        // Prepare today's completion data
        const updatedCompletedByDate = {
            ...completedByDate,
            [todayKey]: [
                ...(completedByDate[todayKey] || []),
                habitId,
            ],
        };

        // Calculate the streak after today's completion
        const { currentStreak } = getHabitStreaks(
            habitId,
            updatedCompletedByDate
        );

        // Mark the habit completed
        dispatch(
            toggleHabitCompletion({
                habitId,
                date: todayKey,
            })
        );

        // Increase total completion count
        dispatch(incrementCompletions());

        // Unlock 30 Completions achievement
        if (totalCompletions + 1 >= 30) {
            dispatch(
                unlockAchievement({
                    id: "thirty-completions",
                    title: "30 Completions",
                    description: "Completed habits 30 times.",
                    icon: "🏅",
                })
            );
        }

        // Unlock 7-Day Streak achievement
        if (currentStreak >= 7) {
            dispatch(
                unlockAchievement({
                    id: "seven-day-streak",
                    title: "7-Day Streak",
                    description: "Completed a habit for 7 consecutive days.",
                    icon: "🔥",
                })
            );
        }
    };
    return (
        <div className="max-w-7xl mx-auto">

            {/* Page heading */}
            <div className="mb-8">
                <p className="text-day-muted text-sm mb-2">
                    BUILD YOUR ROUTINE
                </p>

                <h2 className="text-3xl font-bold">
                    My Habits 🌱
                </h2>

                <p className="text-day-muted mt-2">
                    Small steps every day lead to big changes.
                </p>
            </div>

            {/* Add habit form */}

            <form
                onSubmit={handleSubmitHabit}
                className="bg-white p-6 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center"
            >
                {/* Habit name */}
                <input
                    type="text"
                    value={habitName}
                    onChange={(e) => setHabitName(e.target.value)}
                    placeholder="Enter a new habit..."
                    className="w-full min-w-0 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-day-coral lg:col-span-1"
                />

                {/* Category */}
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3"
                >
                    <option value="Learning">Learning</option>
                    <option value="Health">Health</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Personal">Personal</option>
                    <option value="Productivity">Productivity</option>
                </select>

                {/* Frequency */}
                <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3"
                >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                </select>

                {/* Submit button */}
                <button
                    type="submit"
                    className="w-full bg-day-coral text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:opacity-90 transition"
                >
                    <Plus size={19} />
                    {editingHabitId ? "Update Habit" : "Add Habit"}
                </button>
            </form>



            <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">
                    Your Daily Habits ({habits.length})
                </h3>

                {habits.length === 0 ? (
                    <div className="bg-white rounded-2xl p-10 text-center">
                        <p className="text-4xl mb-3">🌿</p>
                        <p className="font-semibold">
                            No habits added yet!
                        </p>
                        <p className="text-day-muted text-sm mt-2">
                            Add your first habit to get started.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {habits.map((habit) => {
                            const {
                                currentStreak,
                                longestStreak,
                            } = getHabitStreaks(habit.id, completedByDate);

                            return (

                                <div
                                    key={habit.id}
                                    className="bg-day-mint rounded-2xl p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                                >
                                    <div>
                                        <h4 className="font-bold text-lg">
                                            {habit.name}
                                        </h4>

                                        <p className="text-sm text-day-muted mt-1">
                                            {habit.category} • {habit.frequency}
                                        </p>

                                        {/* Streak information */}
                                        <div className="flex flex-wrap gap-4 mt-3 text-sm">

                                            {/* Current Streak */}
                                            <p className="font-semibold text-orange-600 text-sm">
                                                🔥 Current Streak: {currentStreak}{" "}
                                                {currentStreak === 1 ? "day" : "days"}
                                            </p>

                                            {/* Longest Streak */}
                                            <p className="font-semibold text-yellow-700 text-sm">
                                                🏆 Longest Streak: {longestStreak}{" "}
                                                {longestStreak === 1 ? "day" : "days"}
                                            </p>

                                        </div>
                                    </div>


                                    {/* Action buttons */}
                                    <div className="flex items-center gap-2 flex-nowrap shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => handleToggleCompletion(habit.id)}
                                            className={`px-4 py-3 min-w-[135px] whitespace-nowrap shrink-0 rounded-xl font-medium text-sm transition whitespace-nowrap shrink-0
                                                ${todayCompletedHabits.includes(habit.id)
                                                    ? "bg-green-600 text-white"
                                                    : "bg-white text-green-700"
                                                }`}
                                        >
                                            {todayCompletedHabits.includes(habit.id)
                                                ? "Completed ✓"
                                                : "Mark Complete"}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditingHabitId(habit.id);
                                                setHabitName(habit.name);
                                                setCategory(habit.category || "Learning");
                                                setFrequency(habit.frequency || "Daily");
                                            }}
                                            className="bg-white px-4 py-3 rounded-xl text-blue-600 hover:bg-blue-50 whitespace-nowrap shrink-0"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (window.confirm("Delete this habit?")) {
                                                    dispatch({
                                                        type: "habits/deleteHabit",
                                                        payload: habit.id,
                                                    });
                                                }
                                            }}
                                            className="bg-white p-3 rounded-xl text-red-500 hover:bg-red-50 whitespace-nowrap shrink-0"
                                            aria-label={`Delete ${habit.name}`}
                                        >
                                            <Trash2 size={19} />
                                        </button>
                                    </div>
                                </div>

                            );
                        })}

                    </div>

                )}
            </div>

        </div>
    );
}

export default Habits;
