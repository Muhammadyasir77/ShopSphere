import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import { useState } from "react";
import { Users, Search, SlidersHorizontal, Mail, Calendar } from "lucide-react";

function AdminUsers() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const response = await api.get("/users");
      return response.data;
    },
  });

  const users = data?.data?.users || [];
  const totalUsers = data?.data?.totalUsers || 0;

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "all" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-sm font-medium text-gray-500">
          Loading users...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        {error.response?.data?.message || "Failed to load users"}
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Manage Users
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View registered users and their account information.
        </p>
      </div>

      {/* Total Users */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-500">
              Total Registered Users
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 tabular-nums">
              {totalUsers}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Registered accounts on ShopSphere
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users size={24} />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-gray-500" />
          <h2 className="text-sm font-semibold text-gray-800">
            Search and Filters
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Search */}
          <div className="relative min-w-0">
            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customers</option>
            <option value="admin">Admins</option>
          </select>
        </div>
      </div>

      {/* Users List Container */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-gray-200 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              All Users
            </h2>

            <p className="mt-1 text-sm text-gray-500 tabular-nums">
              {filteredUsers.length} users displayed
            </p>
          </div>
        </div>

        {/* Mobile Card View (< 768px) - Zero Horizontal Scroll */}
        <div className="divide-y divide-gray-100 md:hidden">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div key={user._id} className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold uppercase text-blue-700">
                      {user.name.charAt(0)}
                    </div>
                    <span className="truncate text-sm font-semibold text-gray-900">
                      {user.name}
                    </span>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${user.role === "admin"
                        ? "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-200"
                        : "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200"
                      }`}
                  >
                    {user.role}
                  </span>
                </div>

                <div className="space-y-1.5 pl-13 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="shrink-0 text-gray-400" />
                    <span className="break-all">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="shrink-0 text-gray-400" />
                    <span className="tabular-nums">
                      Joined {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-14 text-center">
              <Users size={32} className="mx-auto text-gray-300" />
              <p className="mt-3 text-sm font-semibold text-gray-700">
                No users found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or role filter.
              </p>
            </div>
          )}
        </div>

        {/* Desktop & Tablet Table View (>= 768px) */}
        <div className="hidden md:block">
          <table className="w-full table-fixed text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                <th className="w-[28%] px-6 py-4">User</th>
                <th className="w-[36%] px-6 py-4">Email Address</th>
                <th className="w-[16%] px-6 py-4">Role</th>
                <th className="w-[20%] px-6 py-4">Joined Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* User Name */}
                    <td className="px-6 py-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold uppercase text-blue-700">
                          {user.name.charAt(0)}
                        </div>

                        <span className="truncate text-sm font-semibold text-gray-900">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4">
                      <span className="block truncate text-sm text-gray-600">
                        {user.email}
                      </span>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${user.role === "admin"
                            ? "bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-200"
                            : "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200"
                          }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Joined Date */}
                    <td className="px-6 py-4 text-sm text-gray-600 tabular-nums">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-14 text-center">
                    <Users size={32} className="mx-auto text-gray-300" />

                    <p className="mt-3 text-sm font-semibold text-gray-700">
                      No users found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or role filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;