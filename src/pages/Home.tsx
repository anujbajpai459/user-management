import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  deleteUser,
  getUsers,
} from "../services/userService";

import type { User } from "../types/user";

import UserCard from "../components/UserCard";
import Loader from "../components/Loader";

function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getUsers();

        setUsers(data);
      } catch {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // View user
  const handleViewUser = (id: number) => {
    navigate(`/users/${id}`);
  };

  // Delete user
  const handleDeleteUser = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteUser(id);

      setUsers((previousUsers) =>
        previousUsers.filter(
          (user) => user.id !== id
        )
      );
    } catch{
      setError("Failed to delete user");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Loader />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Users
            </h1>

            <p className="mt-1 text-gray-500">
              Manage all users from one place
            </p>
          </div>

          <button
            onClick={() => navigate("/users/create")}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            + Add User
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {/* Users */}
        {users.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-gray-500">
              No users found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onView={handleViewUser}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Home;