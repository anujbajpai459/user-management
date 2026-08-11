import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getUserById, deleteUser } from "../services/userService";
import type { User } from "../types/user";
import Loader from "../components/Loader";

function UserDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getUserById(Number(id));
        setUser(data);
      } catch {
        setError("Failed to load user details. The user might not exist.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (!confirmed) return;

    try {
      setLoading(true);
      await deleteUser(Number(id));
      alert("User deleted successfully!");
      navigate("/");
    } catch {
      setError("Failed to delete user.");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-red-700 shadow-md">
          <p className="font-semibold">{error || "User not found"}</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Back Button */}
      <Link
        to="/"
        className="mb-8 inline-flex items-center space-x-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Back to Directory</span>
      </Link>

      {/* Main Profile Header */}
      <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-xl shadow-gray-100/50 mb-8">
        <div className="absolute top-0 right-0 h-40 w-40 -mr-10 -mt-10 rounded-full bg-blue-50/50 -z-10"></div>
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center space-y-4 sm:flex-row sm:space-y-0 sm:space-x-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-3xl font-bold text-white shadow-lg shadow-blue-500/30">
              {user.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-extrabold text-gray-900">{user.name}</h1>
              <p className="text-sm font-medium text-gray-400">@{user.username}</p>
              <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
                <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  ID: {user.id}
                </span>
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition"
                >
                  {user.website}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to={`/users/${user.id}/edit`}
              className="inline-flex items-center space-x-1.5 rounded-lg bg-yellow-50 px-4 py-2.5 text-sm font-semibold text-yellow-700 hover:bg-yellow-100 transition duration-200"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span>Edit Profile</span>
            </Link>
            <button
              onClick={handleDelete}
              className="inline-flex items-center space-x-1.5 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 transition duration-200"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span>Delete User</span>
            </button>
          </div>
        </div>
      </div>

      {/* Detail Cards Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {/* Contact Info */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center space-x-3 border-b border-gray-50 pb-4 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Contact Information</h3>
          </div>
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Email Address</dt>
              <dd className="mt-1 text-sm font-medium text-gray-700">{user.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Phone Number</dt>
              <dd className="mt-1 text-sm font-medium text-gray-700">{user.phone}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Website</dt>
              <dd className="mt-1 text-sm font-medium text-gray-700">
                <a href={`https://${user.website}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                  {user.website}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Company Info */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center space-x-3 border-b border-gray-50 pb-4 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Company Information</h3>
          </div>
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Company Name</dt>
              <dd className="mt-1 text-sm font-medium text-gray-700">{user.company.name}</dd>
            </div>
          </dl>
        </div>


      </div>
    </div>
  );
}

export default UserDetails;