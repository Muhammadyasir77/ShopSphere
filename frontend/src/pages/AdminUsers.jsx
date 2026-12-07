
import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import { useState } from "react";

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
  })

  if (isLoading) {
    return <p className="text-gray-600">Loading users...</p>;
  }

  if (isError) {
    return (
      <p className="text-red-600">
        {error.response?.data?.message || "Failed to load users"}
      </p>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        Manage Users
      </h1>

      <p className="mt-2 text-gray-600">
        View registered users and their account information.
      </p>

      {/* Total Users */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <p className="text-sm text-gray-500">Total Registered Users</p>
        <h2 className="mt-2 text-3xl font-bold text-gray-800">
          {totalUsers}
        </h2>
      </div>
      {/* Search and Filter */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="all">All Roles</option>
          <option value="customer">Customers</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Joined Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user._id} className="border-t">
                  <td className="p-4 font-medium">
                    {user.name}
                  </td>

                  <td className="p-4">{user.email}</td>

                  <td className="p-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-sm capitalize">
                      {user.role}
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-8 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsers;
