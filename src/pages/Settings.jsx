
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { updateUserProfile } from "../app/store";
import { useNavigate } from "react-router-dom";

function Settings() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setName(user?.name || "");
    setEmail(user?.email || "");
  }, [user]);

  const handleSave = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const result = dispatch(
      updateUserProfile({
        name: name.trim(),
        email: normalizedEmail,
      })
    );

    if (result.success) {
      setIsEditing(false);
      setError("");
      setMessage(result.message);
    } else {
      setError(result.message);
      setMessage("");
    }
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setEmail(user?.email || "");
    setIsEditing(false);
    setError("");
    setMessage("");
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">
        Settings
      </h1>

      <p className="text-day-muted mb-8">
        Manage your profile and account.
      </p>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">
            Profile Information
          </h2>

          {!isEditing && (
            <button
              onClick={() => {
                setMessage("");
                setError("");
                setIsEditing(true);
              }}
              className="bg-day-coral text-white px-5 py-2 rounded-xl hover:opacity-90 transition"
            >
              Edit Profile
            </button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className="block text-sm text-day-muted mb-2">
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-day-coral"
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-day-muted mb-2">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-day-coral"
                placeholder="Enter your email"
                required
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="bg-day-coral text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-5">
            <div>
              <p className="text-sm text-day-muted">
                Name
              </p>

              <p className="font-semibold">
                {user?.name || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-day-muted">
                Email
              </p>

              <p className="font-semibold break-all">
                {user?.email || "Not available"}
              </p>
            </div>
          </div>
        )}

        {message && (
          <p className="text-green-600 text-sm mt-5">
            {message}
          </p>
        )}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">
        <h2 className="text-xl font-bold mb-4">
          Account
        </h2>

        <button
          onClick={handleLogout}
          className="bg-day-coral text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Settings;
