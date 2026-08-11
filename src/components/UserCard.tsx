import { Link } from "react-router-dom";
import type { User } from "../types/user";

interface UserCardProps {
  user: User;
  onView: (id: number) => void;
  onDelete: (id: number) => void;
}

function UserCard({ user, onView, onDelete }: UserCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between">
      <div>
        <h2 className="mb-4 text-xl font-semibold text-gray-800 truncate">
          {user.name}
        </h2>

        <div className="space-y-2 text-sm text-gray-600">
          <p className="truncate">
            <span className="font-medium text-gray-800">Email:</span>{" "}
            {user.email}
          </p>

          <p className="truncate">
            <span className="font-medium text-gray-800">Phone:</span>{" "}
            {user.phone}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-gray-100 pt-4">
        <button
          onClick={() => onView(user.id)}
          className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-100 transition"
        >
          Details
        </button>
        <Link
          to={`/users/${user.id}/edit`}
          className="rounded-lg bg-yellow-50 px-3 py-2 text-xs font-semibold text-yellow-700 hover:bg-yellow-100 transition"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(user.id)}
          className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default UserCard;